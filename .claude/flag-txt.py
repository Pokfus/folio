# flag-txt.py <html-file> [regex] [context] — strip a fetched page to text; with a regex, print each match with context. For .claude/flag-background-brief.md. Not part of the site.
import re,html,sys
t=open(sys.argv[1],encoding='utf-8',errors='replace').read()
t=re.sub(r'(?is)<script.*?</script>|<style.*?</style>','',t);t=html.unescape(re.sub(r'<[^>]+>',' ',t));t=re.sub(r'\s+',' ',t)
q=sys.argv[2] if len(sys.argv)>2 else None
if q:
  for m in re.finditer(q,t,flags=re.I): print('…',t[max(0,m.start()-int(sys.argv[3] if len(sys.argv)>3 else 400)):m.start()+int(sys.argv[3] if len(sys.argv)>3 else 400)],'…\n')
else: print(t)
