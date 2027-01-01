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

for filename in ('index.html', '404.html'):
    page = Page()
    page.feed((ROOT / filename).read_text())
    assert len(page.ids) == len(set(page.ids)), 'Duplicate IDs'
    assert page.h1_count == 1, 'Exactly one H1'
    # HTMLParser decodes entities too, so &#8212; cannot bypass this guard.
    assert '\u2014' not in ''.join(page.text), 'Em dash in visible copy (including headings and CTAs)'
    assert '\u2014' not in ''.join(page.title), 'Em dash in metadata title'
    assert all('\u2014' not in value for value in page.meta.values()), 'Em dash in OG/Twitter metadata'
    assert all('\u2014' not in value for value in page.accessible_labels), 'Em dash in accessible copy'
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
        assert ''.join(page.title) == 'Spend less time on repetitive legal review | First Law'
        for key in ('og:title', 'twitter:title'):
            assert page.meta[key] == 'Spend less time on repetitive legal review.'
        for key in ('description', 'og:description', 'twitter:description'):
            assert page.meta[key].startswith('Spend less time on repetitive legal review with custom AI automation.')
            for phrase in ('first pass', 'source-linked findings', '21-day pilot from agreed scope', 'private-cloud'):
                assert phrase in page.meta[key], f'Problem/benefit SEO: {key}: {phrase}'
        visible = ' '.join(page.text)
        first_person = re.findall(r"\b(?:we(?:[’'](?:ll|re|ve|d))?|us|our|ours|ourselves|i|me|my|mine|myself)\b", visible, re.I)
        assert len(first_person) <= 3, f'Company-centred copy regression: {first_person}'
        assert 'We build and test against your agreed controls.' in visible
        print(f'PASS outcome narrative: {len(first_person)} first-person tokens (source body, including nav)')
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
anti_slop = ('revolutionise', 'cutting-edge', 'seamless', 'unlock', 'transform your business')
trigger_count = sum(phrase in html for phrase in anti_slop)
assert trigger_count == 0, 'Anti-slop copy trigger'
print(f'PASS anti-slop copy triggers: {trigger_count}/{len(anti_slop)}')
for phrase in ('advokaadibüroo', 'info@firstlaw.io'):
    assert phrase not in html, f'Unsupported or prohibited copy: {phrase}'
assert 'fictional clause' not in html
for phrase in ('spend less time on <span>repetitive legal review.',
               'custom ai automation for legal and compliance teams.',
               'your team repeatedly extracts the same terms, checks the same clauses and routes the same exceptions. get a custom ai workflow that handles the repeatable first pass, links every finding to the source and sends exceptions to the right reviewer. your team keeps the final decision.',
               'less manual checking · more consistent reviews · clear exceptions · human approval.',
               'recurring contract review consumes skilled time: your team repeatedly extracts terms, compares them with the same playbook and chases approvals.',
               'your custom ai workflow structures the repeatable first pass. reviewers get source-linked findings and focus on exceptions requiring judgment. your pilot includes:',
               'a custom implementation', 'not an off-the-shelf platform or advice-only engagement',
               'custom workflow &amp; integrations', 'source-linked review summary',
               'exception routing', 'acceptance tests &amp; staff handover',
               'get a scoped plan', 'try your custom workflow', 'approve &amp; take ownership',
               'one or two agreed integrations', 'named reviewers approve outputs'):
    assert phrase in html, f'Missing client outcome: {phrase}'
for phrase in ('check every finding', 'keep reviewers in charge', 'choose your model &amp; deployment',
               'set your data boundaries', 'approved hosted model apis',
               'private-cloud endpoints', 'local/self-hosted models',
               'selected with your team based on confidentiality, capability, latency, cost and infrastructure constraints',
               'source links let you check', 'human approval'):
    assert phrase in html, f'Missing deployment or accountability benefit: {phrase}'
for phrase in ('we design', 'our approach', 'show us the process', 'we select the model'):
    assert phrase not in html, f'Company-centred copy regression: {phrase}'
assert not re.search(r'\b(?:savings|accuracy|faster|guaranteed|fully offline|100%)\b', html), 'Unsupported performance claim'
assert 'fully offline' not in html and 'every workflow can run locally' not in html
assert 'does not decide whether a contract is legally acceptable' in html
assert html.count('request a 20-minute workflow call <span') == 3
assert 'discuss your workflow <span' in html
assert 'subject=discuss%20your%20workflow' in html
assert 'email to arrange' in html
assert html.count('<section ') == 5, 'Keep the homepage compact'
for removed in ('review-note', 'qualification', 'other-workflows', 'asimov'):
    assert removed not in html, f'Removed long-form content: {removed}'
assert not re.search(r'<(?:script|form|iframe)\b', html)
assert '\u2014' not in (ROOT / 'assets/favicon.svg').read_text(), 'Em dash in SVG title'
print('PASS copy boundaries: no em dashes, hype, obsolete mailbox, runtime scripts, form, or embedded trackers')
