"""Dependency-free production references, managed-offering and decoded wording guards."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
from xml.etree import ElementTree
import json
import re

ROOT = Path(__file__).resolve().parents[1]

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids, self.refs, self.meta, self.labels = [], [], {}, []
        self.text, self.title = [], []
        self.hidden, self.in_title, self.h1_count = 0, False, 0
    def handle_data(self, data):
        if self.in_title: self.title.append(data)
        if not self.hidden: self.text.append(data)
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'title': self.in_title = True
        if tag in ('head', 'script', 'style'): self.hidden += 1
        if tag == 'h1': self.h1_count += 1
        if 'id' in attrs: self.ids.append(attrs['id'])
        self.labels.extend(attrs[k] for k in ('aria-label', 'alt', 'title') if k in attrs)
        self.refs.extend(attrs[k] for k in ('href', 'src') if k in attrs)
        if tag == 'meta': self.meta[attrs.get('property', attrs.get('name'))] = attrs.get('content', '')
    def handle_endtag(self, tag):
        if tag == 'title': self.in_title = False
        if tag in ('head', 'script', 'style'): self.hidden -= 1

def parse(source):
    page = Page(); page.feed(source); return page

def wording(copy):
    assert '\u2014' not in copy, 'Em dash in decoded public copy'
    assert not re.search(r'\bFirst\s+Law\b(?!\s+of\s+Robotics\b)', copy, re.I), 'Brand shorthand'
    assert not re.search(r'\b(?:sell|selling|sells|sold)\b', copy, re.I), 'Use offer/offering'
    assert not re.search(r'(?:\b(?:80|100)%|\bwe guarantee\b|\bfully offline\b)', copy, re.I), 'Unsupported guarantee'

for filename, fixture in [('index.html', 'copy.json'), ('offering/index.html', 'offering.json'), ('404.html', None)]:
    source = (ROOT / filename).read_text(); page = parse(source)
    visible = re.sub(r'\s+', ' ', ''.join(page.text)).strip()
    public = ' '.join([visible, *page.title, *page.meta.values(), *page.labels, *(unquote(r) for r in page.refs)])
    wording(public)
    assert page.h1_count == 1
    assert len(page.ids) == len(set(page.ids))
    assert not re.search(r'<(?:script|form|iframe)\b', source)
    assert '<table' not in source and 'class="card' not in source
    assert not re.search(r'\bFirst\s+Law', source.split('<main')[1].split('</main>')[0], re.I)
    for ref in page.refs:
        url = urlsplit(ref)
        if url.scheme == 'mailto':
            assert url.path == 'robotics@firstlaw.io'; continue
        if url.scheme in ('https', 'http'): continue
        if not url.path and url.fragment:
            assert unquote(url.fragment) in page.ids; continue
        target = (ROOT if url.path.startswith('/') else (ROOT / filename).parent) / unquote(url.path).lstrip('/')
        if target.is_dir(): target /= 'index.html'
        assert target.is_file(), f'Missing reference {filename}: {ref}'
        if url.fragment: assert unquote(url.fragment) in parse(target.read_text()).ids
    if fixture:
        expected = json.loads((ROOT / 'tests' / fixture).read_text())
        assert ''.join(page.title) == expected['title']
        for key in ('og:title', 'twitter:title'): assert page.meta[key] == expected['socialTitle']
        for key in ('description', 'og:description', 'twitter:description'): assert page.meta[key] == expected['description']
        assert source.count('<section ') == 6
        assert re.findall(r'<section[^>]*\bid="([^"]+)"', source) == expected['sections'][1:]
        for phrase in expected['copy'].values(): assert phrase in visible, phrase
        for selector, phrases in expected['required'].items():
            section = re.search(r'<section id="'+selector[1:]+r'".*?</section>', source, re.S)[0]
            text = re.sub(r'\s+', ' ', ''.join(parse(section).text))
            for phrase in phrases: assert phrase in text, f'{selector}: {phrase}'
        canonical = 'https://firstlaw.io/' + ('offering/' if filename.startswith('offering') else '')
        assert f'<link rel="canonical" href="{canonical}">' in source
        assert page.meta['og:url'] == canonical
        assert page.meta['og:image'] == 'https://firstlaw.io/assets/og-image.png'
        if filename == 'index.html':
            for phrase in expected['symptoms']: assert phrase in visible
            assert 'href="/offering/#implementation"' in source
            assert source.count(expected['cta']+' <span') == 3
            assert source.count(expected['href']) == 4
        else:
            assert 'id="implementation"' in source and 'id="production"' in source
            assert source.count('mailto:robotics@firstlaw.io?subject=') == 2
    else: assert page.meta['robots'] == 'noindex'
    print(f'PASS {filename}: purchased result, scope, boundaries, metadata, references and wording')

for ref in re.findall(r'url\(["\']?([^"\')]+)', (ROOT / 'styles.css').read_text()): assert (ROOT / ref).is_file()
wording((ROOT / 'assets/favicon.svg').read_text())
assert 'href="/offering/"' in (ROOT / 'index.html').read_text()
assert 'href="/offering/"' in (ROOT / '404.html').read_text()
assert [n.text for n in ElementTree.parse(ROOT / 'sitemap.xml').findall('.//{*}loc')] == ['https://firstlaw.io/', 'https://firstlaw.io/offering/']
print('PASS assets, internal navigation and sitemap')
html = ' '.join((ROOT / f).read_text().lower() for f in ('index.html', 'offering/index.html', '404.html'))
triggers = ('revolutionise', 'cutting-edge', 'seamless', 'unlock', 'transform your business')
assert not any(p in html for p in triggers)
print('PASS anti-slop copy triggers: 0/5')
for snippet in ('<h1>Bad &#8212; heading</h1>', '<meta name="description" content="Bad &#x2014; metadata">', '<a aria-label="First Law">Home</a>', '<p>SELLING</p>', '<a href="mailto:robotics@firstlaw.io?subject=Bad%20%E2%80%94">Email</a>'):
    p = parse(snippet)
    try: wording(' '.join([*p.text, *p.meta.values(), *p.labels, *(unquote(r) for r in p.refs)]))
    except AssertionError: continue
    raise AssertionError(f'Mutation not rejected: {snippet}')
wording('First Law of Robotics offers managed preparation. We are not an Estonian law firm (advokaadibüroo).')
print('PASS five mutation guards and full-name/negative-professional-boundary acceptance')
