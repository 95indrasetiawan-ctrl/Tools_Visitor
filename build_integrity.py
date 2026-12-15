import hashlib,json,sys,os
root=sys.argv[1]
files=['index.html','app.js','theme.js','sw.js','manifest.webmanifest','welcome.html','namedesk.html','pdfmini.js','xlsxmini.js']
m={'version':2,'files':{f:hashlib.sha256(open(os.path.join(root,f),'rb').read()).hexdigest() for f in files}}
json.dump(m,open(os.path.join(root,'integrity.json'),'w'),indent=1)
print(m)
