// Lee el texto de cada foto en las 4 orientaciones (Vision de macOS). Uso: osascript -l JavaScript ocr4.js foto1 foto2 ...
ObjC.import('Vision'); ObjC.import('Foundation');
function run(argv) {
  const ORI = [["0", 1], ["90", 8], ["180", 3], ["270", 6]]; // up, left, down, right (CGImagePropertyOrientation)
  const out = [];
  for (const path of argv) {
    const url = $.NSURL.fileURLWithPath(path);
    const r = {};
    for (const [k, o] of ORI) {
      const req = $.VNRecognizeTextRequest.alloc.init;
      req.recognitionLevel = 0; req.usesLanguageCorrection = false;
      const h = $.VNImageRequestHandler.alloc.initWithURLOrientationOptions(url, o, $({}));
      h.performRequestsError($([req]), null);
      const res = req.results; const arr = [];
      for (let i = 0; i < res.count; i++) {
        const c = res.objectAtIndex(i).topCandidates(1).objectAtIndex(0);
        const o2 = res.objectAtIndex(i); const b = o2.boundingBox; arr.push({t: c.string.js, c: c.confidence, w: b.size.width, h: b.size.height});
      }
      r[k] = arr;
    }
    out.push(JSON.stringify({f: path, r}));
  }
  return out.join("\n");
}
