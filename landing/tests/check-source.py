"""Dependency-free production references, pain-first narrative and wording checks."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
import re

ROOT = Path(__file__).resolve().parents[1]
EXPECTED = json.loads((ROOT / 'tests/copy.json').read_text())

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids, self.refs, self.meta = [], [], {}
        self.h1_count = 0
        self.text, self.hidden_depth = [], 0
        self.title, self.in_title = [], False
        self.accessible_labels = []
    def handle_data(self, data):
        if self.in_title:
            self.title.append(data)
        if not self.hidden_depth:
            self.text.append(data)
    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False
        if tag in ('head', 'script', 'style'):
            self.hidden_depth -= 1
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'title':
            self.in_title = True
        for key in ('aria-label', 'alt', 'title'):
            if key in attrs:
                self.accessible_labels.append(attrs[key])
        if tag in ('head', 'script', 'style'):
            self.hidden_depth += 1
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'h1':
            self.h1_count += 1
        for key in ('href', 'src'):
            if key in attrs:
                self.refs.append(attrs[key])
        if tag == 'meta':
            self.meta[attrs.get('property', attrs.get('name'))] = attrs.get('content', '')

def check_wording(public_copy):
    assert '\u2014' not in public_copy, 'Em dash in public copy, metadata, labels or decoded links'
    assert not re.search(r'\bFirst\s+Law\b(?!\s+of\s+Robotics\b)', public_copy, re.I), 'Use full company name First Law of Robotics'
    assert not re.search(r'\b(?:sell|selling|sells|sold)\b', public_copy, re.I), 'Prohibited wording; use offer or offering'

for filename in ('index.html', '404.html'):
    source = (ROOT / filename).read_text()
    page = Page()
    page.feed(source)
    assert len(page.ids) == len(set(page.ids)), 'Duplicate IDs'
    assert page.h1_count == 1, 'Exactly one H1'
    public_copy = ' '.join([*page.text, *page.title, *page.meta.values(),
                           *page.accessible_labels, *(unquote(ref) for ref in page.refs)])
    check_wording(public_copy)
    for ref in page.refs:
        url = urlsplit(ref)
        if url.scheme == 'mailto':
            assert url.path == 'robotics@firstlaw.io', ref
        elif url.scheme in ('https', 'http'):
            continue
        elif not url.path and url.fragment:
            assert unquote(url.fragment) in page.ids, ref
        else:
            assert (ROOT / unquote(url.path).lstrip('/')).exists(), f'Missing reference: {filename}: {ref}'
    if filename == 'index.html':
        # Join text nodes without inserting spaces inside inline headline/brand text.
        visible = re.sub(r'\s+', ' ', ''.join(page.text)).strip()
        assert ''.join(page.title) == EXPECTED['title']
        for key in ('og:title', 'twitter:title'):
            assert page.meta[key] == EXPECTED['socialTitle'], key
        for key in ('description', 'og:description', 'twitter:description'):
            assert page.meta[key] == EXPECTED['description'], key
        for phrase in [*EXPECTED['copy'].values(), *EXPECTED['symptoms'], *EXPECTED['discovery']]:
            assert phrase in visible, f'Missing pain-first narrative: {phrase}'
        assert re.findall(r'<section[^>]*\bid="([^"]+)"', source) == EXPECTED['sections'][1:]
        assert source.count('<section ') == 6, 'Six compact sections'
        assert source.count(EXPECTED['cta'] + ' <span') == 3, 'Hero, discovery and final CTA'
        assert source.count(EXPECTED['href']) == 4, 'Honest email CTAs including header'
        assert 'No booking system.' in visible
        for phrase in ('one or two agreed integrations', 'named reviewer for human approval',
                       'We test against agreed acceptance criteria and hand over the workflow to your staff.',
                       'Your team approves it before use.', '21-day pilot from agreed scope',
                       'Ongoing support is optional and separately scoped.',
                       'It does not make legal decisions.', 'No autonomous legal advice or decisions.',
                       'Please don’t email contracts or sensitive personal data'):
            assert phrase in visible, f'Missing implementation or human boundary: {phrase}'
        assert 'We build a custom implementation' in visible, 'Accountable company voice'
        assert not re.search(r'\b(?:savings|accuracy|faster|guaranteed|fully offline|100%)\b', visible, re.I), 'Unsupported claim'
        assert not re.search(r'<(?:script|form|iframe)\b', source)
        # Full name belongs only to branding, metadata and footer, not service claims.
        main = source.split('<main id="main">')[1].split('</main>')[0]
        assert not re.search(r'\bFirst\s+Law', main, re.I)
        assert '<table' not in source and 'class="card' not in source, 'No generic cards or oversized comparison'
        assert page.meta['og:url'] == 'https://firstlaw.io/'
        assert page.meta['og:image'] == 'https://firstlaw.io/assets/og-image.png'
        assert (ROOT / 'assets/og-image.png').is_file()
        first_person = re.findall(r"\b(?:we(?:[’'](?:ll|re|ve|d))?|us|our|ours|ourselves|i|me|my|mine|myself)\b", visible, re.I)
        print(f'PASS pain-first hero, six symptoms, two entry paths, five discovery outputs, pilot result, qualification and deployment; {len(first_person)} first-person tokens (accountable voice and CTAs)')
    else:
        assert page.meta['robots'] == 'noindex'
    print(f'PASS source: {filename}, references, IDs, H1, mailto, metadata and naming/wording rules')

for ref in re.findall(r'url\(["\']?([^"\')]+)', (ROOT / 'styles.css').read_text()):
    assert (ROOT / ref).is_file(), f'Missing CSS asset: {ref}'
check_wording((ROOT / 'assets/favicon.svg').read_text())
print('PASS CSS references and favicon wording')

html = (ROOT / 'index.html').read_text().lower()
anti_slop = ('revolutionise', 'cutting-edge', 'seamless', 'unlock', 'transform your business')
trigger_count = sum(phrase in html for phrase in anti_slop)
assert trigger_count == 0, 'Anti-slop copy trigger'
for phrase in ('advokaadibüroo', 'info@firstlaw.io', 'fictional clause', 'every workflow can run locally'):
    assert phrase not in html, f'Unsupported or prohibited copy: {phrase}'
print(f'PASS anti-slop copy triggers: {trigger_count}/{len(anti_slop)}')

# Guard self-tests: entities are decoded by Page, links by unquote.
for snippet in ('<h1>Bad &#8212; heading</h1>', '<meta name="description" content="Bad &#x2014; metadata">',
                '<a aria-label="First Law">Home</a>', '<p>SELLING</p>',
                '<a href="mailto:robotics@firstlaw.io?subject=Bad%20%E2%80%94">Email</a>'):
    mutation = Page()
    mutation.feed(snippet)
    try:
        check_wording(' '.join([*mutation.text, *mutation.meta.values(), *mutation.accessible_labels,
                               *(unquote(ref) for ref in mutation.refs)]))
    except AssertionError:
        continue
    raise AssertionError(f'Wording guard failed mutation: {snippet}')
check_wording('First Law of Robotics offers custom automation.')
print('PASS 5 prohibited-copy mutation checks and full-name/offering acceptance')
