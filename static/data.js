// Every number plotted on the page. Sources refer to arXiv 2605.18199v1.
window.DATA = {
  metrics: ['nDCG@10', 'MAP', 'Precision@10', 'Recall@10'],
  // Table 4, NTCIR-15 tabular subset. Order: nDCG@10, MAP, P@10, R@10.
  ntcir: [
    { name: 'PIPER', us: 1, nl: [.676, .560, .480, .647], kw: [.578, .483, .430, .563] },
    { name: 'Dense-BGE', nl: [.510, .364, .360, .468], kw: [.487, .342, .360, .480] },
    { name: 'ColBERTv2', nl: [.389, .242, .280, .389], kw: [.398, .263, .270, .369] },
    { name: 'SPLADE', nl: [.386, .234, .280, .373], kw: [.379, .253, .270, .339] },
    { name: 'BM25', nl: [.336, .192, .250, .347], kw: [.330, .204, .260, .301] },
    { name: 'TAPAS-base', nl: [.128, .035, .110, .104], kw: [.177, .089, .160, .161] }
  ],
  // Table 2, Recall@10
  target: [
    ['PIPER', .784, .729, 1], ['PIPER, no query optimization', .783, .780, 1],
    ['Dense table embedding', .741, .963], ['Dense table embedding, column names only', .208, .658],
    ['Dense row-level embedding', .711, .951], ['pT + QGpT', .586, .915], ['pT', .573, .867],
    ['Dense metadata embedding', .436, .820],
    ['BM25', .082, .967], ['BM25, no table title', .084, .592],
    ['TF-IDF', .083, .963], ['TF-IDF, no table title', .039, .583]
  ]
};
