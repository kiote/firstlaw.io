"""Dependency-free production reference and content checks."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import re

ROOT = Path(__file__).resolve().parents[1]

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids, self.refs, self.meta = [], [], {}
        self.h1_count = 0
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'h1':
            self.h1_count += 1
        for key in ('href', 'src'):
            if key in attrs:
                self.refs.append(attrs[key])
        if tag == 'meta':
            self.meta[attrs.get('property', attrs.get('name'))] = attrs.get('content', '')

for filename in ('index.html', '404.html'):
    page = Page()
    page.feed((ROOT / filename).read_text())
    assert len(page.ids) == len(set(page.ids)), 'Duplicate IDs'
    assert page.h1_count == 1, 'Exactly one H1'
    for ref in page.refs:
        url = urlsplit(ref)
        if url.scheme == 'mailto':
            assert url.path == 'robotics@firstlaw.io', ref
        elif url.scheme in ('https', 'http'):
            continue
        elif not url.path and url.fragment:
            assert unquote(url.fragment) in page.ids, ref
        else:
            file = ROOT / unquote(url.path).lstrip('/')
            assert file.exists(), f'Missing local reference: {filename}: {ref}'
    if filename == 'index.html':
        for key in ('description', 'og:description', 'twitter:description'):
            assert 'custom ai automation' in page.meta[key].lower(), f'Custom AI automation SEO: {key}'
            for phrase in ('hosted', 'local/self-hosted', 'human approval'):
                assert phrase in page.meta[key].lower(), f'Deployment SEO: {key}: {phrase}'
        title = re.search(r'<title>(.*?)</title>', (ROOT / filename).read_text()).group(1).lower()
        assert all(phrase in title for phrase in ('custom ai automation', 'hosted', 'local/self-hosted'))
        for key in ('og:title', 'twitter:title'):
            assert 'custom ai automation' in page.meta[key].lower()
        assert page.meta['og:url'] == 'https://firstlaw.io/'
        assert page.meta['og:image'] == 'https://firstlaw.io/assets/og-image.png'
        assert (ROOT / 'assets/og-image.png').is_file()
    else:
        assert page.meta['robots'] == 'noindex'
    print(f'PASS source: {filename}, references, IDs, headings, mailto, metadata')

for ref in re.findall(r'url\(["\']?([^"\')]+)', (ROOT / 'styles.css').read_text()):
    assert (ROOT / ref).is_file(), f'Missing CSS asset: {ref}'
print('PASS CSS asset references')

html = (ROOT / 'index.html').read_text().lower()
for phrase in ('revolutionise', 'cutting-edge', 'seamless', 'unlock', 'transform your business', 'advokaadibüroo', 'info@firstlaw.io'):
    assert phrase not in html, f'Unsupported or prohibited copy: {phrase}'
assert 'fictional clause' not in html
for phrase in ('custom ai automation for the legal work', 'we design and build a secure workflow',
               'your documents · your rules · your reviewers · your systems.',
               'a custom implementation', 'not an off-the-shelf legal-ai platform or advice-only engagement',
               'show us the process', 'we design &amp; build', 'your team approves',
               'one or two agreed integrations', 'named reviewers approve outputs'):
    assert phrase in html, f'Missing custom implementation message: {phrase}'
for phrase in ('depending on workflow and data requirements', 'approved hosted model apis',
               'private-cloud endpoints', 'local/self-hosted models',
               'we select the model and deployment with you',
               'confidentiality, capability, latency, cost and infrastructure constraints',
               'source links let reviewers check', 'named human approval'):
    assert phrase in html, f'Missing deployment or accountability message: {phrase}'
assert 'fully offline' not in html and 'every workflow can run locally' not in html
assert 'does not decide whether a contract is legally acceptable' in html
assert html.count('request a 20-minute workflow call <span') == 3
assert 'tell us about a workflow <span' in html
assert 'email us to arrange' in html
assert html.count('<section ') == 5, 'Keep the homepage compact'
for removed in ('review-note', 'qualification', 'other-workflows', 'asimov'):
    assert removed not in html, f'Removed long-form content: {removed}'
assert not re.search(r'<(?:script|form|iframe)\b', html)
print('PASS copy boundaries: no hype, obsolete mailbox, runtime scripts, form, or embedded trackers')
