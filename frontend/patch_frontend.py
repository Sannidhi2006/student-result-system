from pathlib import Path

# Patch dashboard.html hero skeleton insertion
path = Path('dashboard.html')
text = path.read_text(encoding='utf-8')
search = '      <section class="hero-grid" id="heroGrid">'
replace = ('      <div class="hero-skeleton" id="heroSkeleton">\n'
           '        <div class="skeleton-card"></div>\n'
           '        <div class="skeleton-card"></div>\n'
           '        <div class="skeleton-card"></div>\n'
           '        <div class="skeleton-card"></div>\n'
           '      </div>\n\n'
           '      <section class="hero-grid hidden" id="heroGrid">')
if search not in text:
    raise SystemExit('dashboard snippet not found')
text = text.replace(search, replace, 1)
path.write_text(text, encoding='utf-8')
print('dashboard.html patched')

# Patch app.js loading state
path = Path('app.js')
text = path.read_text(encoding='utf-8')
search = "  document.getElementById('tableSkeleton').classList.add('hidden');"
replace = ("  document.getElementById('heroSkeleton').classList.add('hidden');\n"
           "  document.getElementById('heroGrid').classList.remove('hidden');\n"
           "  document.getElementById('tableSkeleton').classList.add('hidden');")
if search not in text:
    raise SystemExit('app.js snippet not found')
text = text.replace(search, replace, 1)
path.write_text(text, encoding='utf-8')
print('app.js patched')
