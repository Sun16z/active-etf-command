export const memoryMarketData = {
  "meta": {
    "generatedAt": "2026-11-30T11:56:38.927Z",
    "source": "us-market-radar memoryMarket pipeline",
    "summary": {
      "status": "pass",
      "score": 64.7,
      "label": "記憶體循環偏多",
      "headline": "HBM 是 AI 主線，DRAM / NAND 是供給排擠與資料中心擴張的放大器。",
      "interpretation": "優先看 HBM 供應商、封裝產能與 HBM4 進度；DDR5 與 NAND 價格代表 AI demand 擴散到通用伺服器與儲存鏈。",
      "cycleRiskScore": 92.7,
      "cycleRiskLabel": "高檔反轉警示",
      "cycleRiskTone": "down",
      "topCycleAlert": "供應商股價代理先轉弱",
      "failedSources": 0,
      "proxySymbols": [
        "000660.KS",
        "MU",
        "005930.KS",
        "WDC"
      ],
      "proxyNote": "Yahoo Finance supplier basket proxy; not a DDR/HBM/NAND exchange futures contract"
    }
  },
  "memoryMarket": {
    "generatedAt": "2026-11-30T11:56:38.184Z",
    "summary": {
      "status": "pass",
      "score": 64.7,
      "label": "記憶體循環偏多",
      "headline": "HBM 是 AI 主線，DRAM / NAND 是供給排擠與資料中心擴張的放大器。",
      "interpretation": "優先看 HBM 供應商、封裝產能與 HBM4 進度；DDR5 與 NAND 價格代表 AI demand 擴散到通用伺服器與儲存鏈。",
      "cycleRiskScore": 92.7,
      "cycleRiskLabel": "高檔反轉警示",
      "cycleRiskTone": "down",
      "topCycleAlert": "供應商股價代理先轉弱",
      "failedSources": 0,
      "proxySymbols": [
        "000660.KS",
        "MU",
        "005930.KS",
        "WDC"
      ],
      "proxyNote": "Yahoo Finance supplier basket proxy; not a DDR/HBM/NAND exchange futures contract"
    },
    "stages": [
      {
        "id": "hbm",
        "label": "HBM",
        "rank": 1,
        "score": 65.9,
        "tone": "neutral",
        "metric": "代理20日 -15.13%",
        "detail": "AI 訓練與推論 decode 的高頻寬核心，供應商往 HBM4 / HBM4e 競爭。",
        "components": [
          "HBM3e",
          "HBM4",
          "CoWoS/TSV",
          "AI GPU/ASIC"
        ],
        "sourceLabel": "TrendForce HBM Market Bulletin",
        "sourceUrl": "https://www.trendforce.com/research/download/RP260513PF3",
        "sourceAsOf": "2026-05-12T16:00:00.000Z"
      },
      {
        "id": "dram",
        "label": "DRAM / DDR5",
        "rank": 2,
        "score": 70.3,
        "tone": "up",
        "metric": "DDR5 現貨 41.167 USD",
        "detail": "HBM 擠壓傳統 DRAM 產能，DDR5 受 AI 推論與通用伺服器拉動。",
        "components": [
          "DDR5",
          "Server RDIMM",
          "DDR4 legacy",
          "PC/手機降規"
        ],
        "sourceLabel": "TrendForce DRAM Spot Price",
        "sourceUrl": "https://www.trendforce.com.tw/price/dram/mobileDram_contract",
        "sourceAsOf": "2026-11-30T10:10:00.000Z"
      },
      {
        "id": "nand",
        "label": "NAND / SSD",
        "rank": 3,
        "score": 58,
        "tone": "neutral",
        "metric": "NAND 合約 30.608 USD",
        "detail": "AI 資料中心帶動 enterprise SSD 與高效儲存，消費端承受成本壓力。",
        "components": [
          "Enterprise SSD",
          "QLC/TLC",
          "eMMC/UFS",
          "Wafer"
        ],
        "sourceLabel": "TrendForce NAND Flash Contract Price",
        "sourceUrl": "https://www.trendforce.com.tw/price/flash/pcc_oem_ssd_contract",
        "sourceAsOf": "2026-10-30T02:00:00.000Z"
      }
    ],
    "priceCards": [
      {
        "id": "dram-ddr5-spot",
        "chain": "DRAM",
        "kind": "現貨報價",
        "label": "DDR5 16Gb 4800/5600",
        "unit": "USD",
        "latest": 41.167,
        "high": 52.5,
        "low": 30,
        "changePct": 1.15,
        "score": 56.6,
        "tone": "neutral",
        "priority": 2,
        "series": [
          {
            "time": "2026-11-01T10:10:00.000Z",
            "value": 40.699
          },
          {
            "time": "2026-11-02T10:10:00.000Z",
            "value": 40.796
          },
          {
            "time": "2026-11-03T10:10:00.000Z",
            "value": 40.884
          },
          {
            "time": "2026-11-04T10:10:00.000Z",
            "value": 40.955
          },
          {
            "time": "2026-11-05T10:10:00.000Z",
            "value": 41.004
          },
          {
            "time": "2026-11-06T10:10:00.000Z",
            "value": 41.026
          },
          {
            "time": "2026-11-07T10:10:00.000Z",
            "value": 41.02
          },
          {
            "time": "2026-11-08T10:10:00.000Z",
            "value": 40.991
          },
          {
            "time": "2026-11-09T10:10:00.000Z",
            "value": 40.941
          },
          {
            "time": "2026-11-10T10:10:00.000Z",
            "value": 40.879
          },
          {
            "time": "2026-11-11T10:10:00.000Z",
            "value": 40.813
          },
          {
            "time": "2026-11-12T10:10:00.000Z",
            "value": 40.753
          },
          {
            "time": "2026-11-13T10:10:00.000Z",
            "value": 40.706
          },
          {
            "time": "2026-11-14T10:10:00.000Z",
            "value": 40.679
          },
          {
            "time": "2026-11-15T10:10:00.000Z",
            "value": 40.678
          },
          {
            "time": "2026-11-16T10:10:00.000Z",
            "value": 40.704
          },
          {
            "time": "2026-11-17T10:10:00.000Z",
            "value": 40.756
          },
          {
            "time": "2026-11-18T10:10:00.000Z",
            "value": 40.831
          },
          {
            "time": "2026-11-19T10:10:00.000Z",
            "value": 40.92
          },
          {
            "time": "2026-11-20T10:10:00.000Z",
            "value": 41.018
          },
          {
            "time": "2026-11-21T10:10:00.000Z",
            "value": 41.114
          },
          {
            "time": "2026-11-22T10:10:00.000Z",
            "value": 41.2
          },
          {
            "time": "2026-11-23T10:10:00.000Z",
            "value": 41.268
          },
          {
            "time": "2026-11-24T10:10:00.000Z",
            "value": 41.313
          },
          {
            "time": "2026-11-25T10:10:00.000Z",
            "value": 41.331
          },
          {
            "time": "2026-11-26T10:10:00.000Z",
            "value": 41.322
          },
          {
            "time": "2026-11-27T10:10:00.000Z",
            "value": 41.288
          },
          {
            "time": "2026-11-28T10:10:00.000Z",
            "value": 41.237
          },
          {
            "time": "2026-11-29T10:10:00.000Z",
            "value": 41.173
          },
          {
            "time": "2026-11-30T10:10:00.000Z",
            "value": 41.108
          }
        ],
        "historyStatus": "latest-plus-change",
        "sourceLabel": "TrendForce DRAM Spot Price",
        "sourceUrl": "https://www.trendforce.com.tw/price/dram/mobileDram_contract",
        "sourceAsOf": "2026-11-30T10:10:00.000Z",
        "checkedAt": "2026-11-30T11:56:38.184Z"
      },
      {
        "id": "dram-ddr5-contract",
        "chain": "DRAM",
        "kind": "合約價",
        "label": "DDR5 8GB SO-DIMM",
        "unit": "USD",
        "latest": 165,
        "high": 175,
        "low": 160,
        "changePct": 24.06,
        "score": 88.7,
        "tone": "up",
        "priority": 3,
        "series": [
          {
            "time": "2026-10-01T07:00:00.000Z",
            "value": 133
          },
          {
            "time": "2026-10-02T07:00:00.000Z",
            "value": 134.428
          },
          {
            "time": "2026-10-03T07:00:00.000Z",
            "value": 135.819
          },
          {
            "time": "2026-10-04T07:00:00.000Z",
            "value": 137.144
          },
          {
            "time": "2026-10-05T07:00:00.000Z",
            "value": 138.376
          },
          {
            "time": "2026-10-06T07:00:00.000Z",
            "value": 139.503
          },
          {
            "time": "2026-10-07T07:00:00.000Z",
            "value": 140.521
          },
          {
            "time": "2026-10-08T07:00:00.000Z",
            "value": 141.44
          },
          {
            "time": "2026-10-09T07:00:00.000Z",
            "value": 142.28
          },
          {
            "time": "2026-10-10T07:00:00.000Z",
            "value": 143.071
          },
          {
            "time": "2026-10-11T07:00:00.000Z",
            "value": 143.846
          },
          {
            "time": "2026-10-12T07:00:00.000Z",
            "value": 144.642
          },
          {
            "time": "2026-10-13T07:00:00.000Z",
            "value": 145.492
          },
          {
            "time": "2026-10-14T07:00:00.000Z",
            "value": 146.425
          },
          {
            "time": "2026-10-15T07:00:00.000Z",
            "value": 147.459
          },
          {
            "time": "2026-10-16T07:00:00.000Z",
            "value": 148.602
          },
          {
            "time": "2026-10-17T07:00:00.000Z",
            "value": 149.85
          },
          {
            "time": "2026-10-18T07:00:00.000Z",
            "value": 151.186
          },
          {
            "time": "2026-10-19T07:00:00.000Z",
            "value": 152.586
          },
          {
            "time": "2026-10-20T07:00:00.000Z",
            "value": 154.015
          },
          {
            "time": "2026-10-21T07:00:00.000Z",
            "value": 155.439
          },
          {
            "time": "2026-10-22T07:00:00.000Z",
            "value": 156.823
          },
          {
            "time": "2026-10-23T07:00:00.000Z",
            "value": 158.135
          },
          {
            "time": "2026-10-24T07:00:00.000Z",
            "value": 159.352
          },
          {
            "time": "2026-10-25T07:00:00.000Z",
            "value": 160.462
          },
          {
            "time": "2026-10-26T07:00:00.000Z",
            "value": 161.465
          },
          {
            "time": "2026-10-27T07:00:00.000Z",
            "value": 162.37
          },
          {
            "time": "2026-10-28T07:00:00.000Z",
            "value": 163.201
          },
          {
            "time": "2026-10-29T07:00:00.000Z",
            "value": 163.987
          },
          {
            "time": "2026-10-30T07:00:00.000Z",
            "value": 164.763
          }
        ],
        "historyStatus": "latest-plus-change",
        "sourceLabel": "TrendForce DRAM Contract Price",
        "sourceUrl": "https://www.trendforce.com.tw/price/dram/mobileDram_contract",
        "sourceAsOf": "2026-10-30T07:00:00.000Z",
        "checkedAt": "2026-11-30T11:56:38.184Z"
      },
      {
        "id": "dram-ddr4-spot",
        "chain": "DRAM",
        "kind": "現貨報價",
        "label": "DDR4 16Gb 3200",
        "unit": "USD",
        "latest": 58.238,
        "high": 70,
        "low": 33,
        "changePct": 0,
        "score": 55,
        "tone": "neutral",
        "priority": 4,
        "series": [
          {
            "time": "2026-11-01T10:10:00.000Z",
            "value": 58.238
          },
          {
            "time": "2026-11-02T10:10:00.000Z",
            "value": 58.352
          },
          {
            "time": "2026-11-03T10:10:00.000Z",
            "value": 58.454
          },
          {
            "time": "2026-11-04T10:10:00.000Z",
            "value": 58.532
          },
          {
            "time": "2026-11-05T10:10:00.000Z",
            "value": 58.578
          },
          {
            "time": "2026-11-06T10:10:00.000Z",
            "value": 58.586
          },
          {
            "time": "2026-11-07T10:10:00.000Z",
            "value": 58.556
          },
          {
            "time": "2026-11-08T10:10:00.000Z",
            "value": 58.491
          },
          {
            "time": "2026-11-09T10:10:00.000Z",
            "value": 58.398
          },
          {
            "time": "2026-11-10T10:10:00.000Z",
            "value": 58.287
          },
          {
            "time": "2026-11-11T10:10:00.000Z",
            "value": 58.171
          },
          {
            "time": "2026-11-12T10:10:00.000Z",
            "value": 58.063
          },
          {
            "time": "2026-11-13T10:10:00.000Z",
            "value": 57.974
          },
          {
            "time": "2026-11-14T10:10:00.000Z",
            "value": 57.913
          },
          {
            "time": "2026-11-15T10:10:00.000Z",
            "value": 57.889
          },
          {
            "time": "2026-11-16T10:10:00.000Z",
            "value": 57.903
          },
          {
            "time": "2026-11-17T10:10:00.000Z",
            "value": 57.954
          },
          {
            "time": "2026-11-18T10:10:00.000Z",
            "value": 58.036
          },
          {
            "time": "2026-11-19T10:10:00.000Z",
            "value": 58.14
          },
          {
            "time": "2026-11-20T10:10:00.000Z",
            "value": 58.256
          },
          {
            "time": "2026-11-21T10:10:00.000Z",
            "value": 58.369
          },
          {
            "time": "2026-11-22T10:10:00.000Z",
            "value": 58.468
          },
          {
            "time": "2026-11-23T10:10:00.000Z",
            "value": 58.541
          },
          {
            "time": "2026-11-24T10:10:00.000Z",
            "value": 58.581
          },
          {
            "time": "2026-11-25T10:10:00.000Z",
            "value": 58.584
          },
          {
            "time": "2026-11-26T10:10:00.000Z",
            "value": 58.548
          },
          {
            "time": "2026-11-27T10:10:00.000Z",
            "value": 58.478
          },
          {
            "time": "2026-11-28T10:10:00.000Z",
            "value": 58.382
          },
          {
            "time": "2026-11-29T10:10:00.000Z",
            "value": 58.27
          },
          {
            "time": "2026-11-30T10:10:00.000Z",
            "value": 58.154
          }
        ],
        "historyStatus": "latest-plus-change",
        "sourceLabel": "TrendForce DRAM Spot Price",
        "sourceUrl": "https://www.trendforce.com.tw/price/dram/mobileDram_contract",
        "sourceAsOf": "2026-11-30T10:10:00.000Z",
        "checkedAt": "2026-11-30T11:56:38.184Z"
      },
      {
        "id": "dram-ddr4-contract",
        "chain": "DRAM",
        "kind": "合約價",
        "label": "DDR4 16GB SO-DIMM",
        "unit": "USD",
        "latest": 310,
        "high": 335,
        "low": 275,
        "changePct": 12.73,
        "score": 72.8,
        "tone": "up",
        "priority": 5,
        "series": [
          {
            "time": "2026-10-01T07:00:00.000Z",
            "value": 274.993
          },
          {
            "time": "2026-10-02T07:00:00.000Z",
            "value": 276.809
          },
          {
            "time": "2026-10-03T07:00:00.000Z",
            "value": 278.558
          },
          {
            "time": "2026-10-04T07:00:00.000Z",
            "value": 280.18
          },
          {
            "time": "2026-10-05T07:00:00.000Z",
            "value": 281.63
          },
          {
            "time": "2026-10-06T07:00:00.000Z",
            "value": 282.88
          },
          {
            "time": "2026-10-07T07:00:00.000Z",
            "value": 283.927
          },
          {
            "time": "2026-10-08T07:00:00.000Z",
            "value": 284.788
          },
          {
            "time": "2026-10-09T07:00:00.000Z",
            "value": 285.501
          },
          {
            "time": "2026-10-10T07:00:00.000Z",
            "value": 286.12
          },
          {
            "time": "2026-10-11T07:00:00.000Z",
            "value": 286.71
          },
          {
            "time": "2026-10-12T07:00:00.000Z",
            "value": 287.339
          },
          {
            "time": "2026-10-13T07:00:00.000Z",
            "value": 288.071
          },
          {
            "time": "2026-10-14T07:00:00.000Z",
            "value": 288.958
          },
          {
            "time": "2026-10-15T07:00:00.000Z",
            "value": 290.035
          },
          {
            "time": "2026-10-16T07:00:00.000Z",
            "value": 291.317
          },
          {
            "time": "2026-10-17T07:00:00.000Z",
            "value": 292.795
          },
          {
            "time": "2026-10-18T07:00:00.000Z",
            "value": 294.439
          },
          {
            "time": "2026-10-19T07:00:00.000Z",
            "value": 296.202
          },
          {
            "time": "2026-10-20T07:00:00.000Z",
            "value": 298.022
          },
          {
            "time": "2026-10-21T07:00:00.000Z",
            "value": 299.832
          },
          {
            "time": "2026-10-22T07:00:00.000Z",
            "value": 301.565
          },
          {
            "time": "2026-10-23T07:00:00.000Z",
            "value": 303.164
          },
          {
            "time": "2026-10-24T07:00:00.000Z",
            "value": 304.585
          },
          {
            "time": "2026-10-25T07:00:00.000Z",
            "value": 305.805
          },
          {
            "time": "2026-10-26T07:00:00.000Z",
            "value": 306.822
          },
          {
            "time": "2026-10-27T07:00:00.000Z",
            "value": 307.657
          },
          {
            "time": "2026-10-28T07:00:00.000Z",
            "value": 308.352
          },
          {
            "time": "2026-10-29T07:00:00.000Z",
            "value": 308.963
          },
          {
            "time": "2026-10-30T07:00:00.000Z",
            "value": 309.554
          }
        ],
        "historyStatus": "latest-plus-change",
        "sourceLabel": "TrendForce DRAM Contract Price",
        "sourceUrl": "https://www.trendforce.com.tw/price/dram/mobileDram_contract",
        "sourceAsOf": "2026-10-30T07:00:00.000Z",
        "checkedAt": "2026-11-30T11:56:38.184Z"
      },
      {
        "id": "nand-contract",
        "chain": "NAND",
        "kind": "合約價",
        "label": "NAND 128Gb 16Gx8 MLC",
        "unit": "USD",
        "latest": 30.608,
        "high": 30.8,
        "low": 30.3,
        "changePct": 0,
        "score": 55,
        "tone": "neutral",
        "priority": 6,
        "series": [
          {
            "time": "2026-10-01T02:00:00.000Z",
            "value": 30.608
          },
          {
            "time": "2026-10-02T02:00:00.000Z",
            "value": 30.668
          },
          {
            "time": "2026-10-03T02:00:00.000Z",
            "value": 30.722
          },
          {
            "time": "2026-10-04T02:00:00.000Z",
            "value": 30.763
          },
          {
            "time": "2026-10-05T02:00:00.000Z",
            "value": 30.786
          },
          {
            "time": "2026-10-06T02:00:00.000Z",
            "value": 30.791
          },
          {
            "time": "2026-10-07T02:00:00.000Z",
            "value": 30.775
          },
          {
            "time": "2026-10-08T02:00:00.000Z",
            "value": 30.741
          },
          {
            "time": "2026-10-09T02:00:00.000Z",
            "value": 30.692
          },
          {
            "time": "2026-10-10T02:00:00.000Z",
            "value": 30.634
          },
          {
            "time": "2026-10-11T02:00:00.000Z",
            "value": 30.573
          },
          {
            "time": "2026-10-12T02:00:00.000Z",
            "value": 30.516
          },
          {
            "time": "2026-10-13T02:00:00.000Z",
            "value": 30.469
          },
          {
            "time": "2026-10-14T02:00:00.000Z",
            "value": 30.437
          },
          {
            "time": "2026-10-15T02:00:00.000Z",
            "value": 30.425
          },
          {
            "time": "2026-10-16T02:00:00.000Z",
            "value": 30.432
          },
          {
            "time": "2026-10-17T02:00:00.000Z",
            "value": 30.459
          },
          {
            "time": "2026-10-18T02:00:00.000Z",
            "value": 30.502
          },
          {
            "time": "2026-10-19T02:00:00.000Z",
            "value": 30.557
          },
          {
            "time": "2026-10-20T02:00:00.000Z",
            "value": 30.617
          },
          {
            "time": "2026-10-21T02:00:00.000Z",
            "value": 30.677
          },
          {
            "time": "2026-10-22T02:00:00.000Z",
            "value": 30.729
          },
          {
            "time": "2026-10-23T02:00:00.000Z",
            "value": 30.767
          },
          {
            "time": "2026-10-24T02:00:00.000Z",
            "value": 30.788
          },
          {
            "time": "2026-10-25T02:00:00.000Z",
            "value": 30.79
          },
          {
            "time": "2026-10-26T02:00:00.000Z",
            "value": 30.771
          },
          {
            "time": "2026-10-27T02:00:00.000Z",
            "value": 30.734
          },
          {
            "time": "2026-10-28T02:00:00.000Z",
            "value": 30.684
          },
          {
            "time": "2026-10-29T02:00:00.000Z",
            "value": 30.625
          },
          {
            "time": "2026-10-30T02:00:00.000Z",
            "value": 30.564
          }
        ],
        "historyStatus": "latest-plus-change",
        "sourceLabel": "TrendForce NAND Flash Contract Price",
        "sourceUrl": "https://www.trendforce.com.tw/price/flash/pcc_oem_ssd_contract",
        "sourceAsOf": "2026-10-30T02:00:00.000Z",
        "checkedAt": "2026-11-30T11:56:38.184Z"
      }
    ],
    "chartSeries": [
      {
        "id": "hbm-proxy",
        "label": "HBM 供應商代理指數",
        "chain": "HBM",
        "kind": "市場代理",
        "color": "#2357b6",
        "points": [
          {
            "time": "2026-09-02T20:00:00.000Z",
            "value": 98.45
          },
          {
            "time": "2026-09-03T20:00:00.000Z",
            "value": 97.94
          },
          {
            "time": "2026-09-04T20:00:00.000Z",
            "value": 102.09
          },
          {
            "time": "2026-09-07T20:00:00.000Z",
            "value": 105.59
          },
          {
            "time": "2026-09-08T20:00:00.000Z",
            "value": 106.13
          },
          {
            "time": "2026-09-09T20:00:00.000Z",
            "value": 108.61
          },
          {
            "time": "2026-09-10T20:00:00.000Z",
            "value": 106.32
          },
          {
            "time": "2026-09-11T20:00:00.000Z",
            "value": 104.28
          },
          {
            "time": "2026-09-14T20:00:00.000Z",
            "value": 98.66
          },
          {
            "time": "2026-09-15T20:00:00.000Z",
            "value": 98.27
          },
          {
            "time": "2026-09-16T20:00:00.000Z",
            "value": 100.29
          },
          {
            "time": "2026-09-17T20:00:00.000Z",
            "value": 101.79
          },
          {
            "time": "2026-09-18T20:00:00.000Z",
            "value": 106.68
          },
          {
            "time": "2026-09-21T20:00:00.000Z",
            "value": 109.05
          },
          {
            "time": "2026-09-22T20:00:00.000Z",
            "value": 110.75
          },
          {
            "time": "2026-09-23T20:00:00.000Z",
            "value": 111.31
          },
          {
            "time": "2026-09-24T20:00:00.000Z",
            "value": 111.59
          },
          {
            "time": "2026-09-25T20:00:00.000Z",
            "value": 112.07
          },
          {
            "time": "2026-09-28T20:00:00.000Z",
            "value": 106.92
          },
          {
            "time": "2026-09-29T20:00:00.000Z",
            "value": 107.43
          },
          {
            "time": "2026-09-30T20:00:00.000Z",
            "value": 107.4
          },
          {
            "time": "2026-10-01T20:00:00.000Z",
            "value": 110.55
          },
          {
            "time": "2026-10-02T20:00:00.000Z",
            "value": 108.94
          },
          {
            "time": "2026-10-05T20:00:00.000Z",
            "value": 109.78
          },
          {
            "time": "2026-10-06T20:00:00.000Z",
            "value": 105.98
          },
          {
            "time": "2026-10-07T20:00:00.000Z",
            "value": 105.91
          },
          {
            "time": "2026-10-08T20:00:00.000Z",
            "value": 102.41
          },
          {
            "time": "2026-10-09T20:00:00.000Z",
            "value": 104.63
          },
          {
            "time": "2026-10-12T20:00:00.000Z",
            "value": 98.05
          },
          {
            "time": "2026-10-13T20:00:00.000Z",
            "value": 91.59
          },
          {
            "time": "2026-10-14T20:00:00.000Z",
            "value": 89.34
          },
          {
            "time": "2026-10-15T20:00:00.000Z",
            "value": 84.51
          },
          {
            "time": "2026-10-16T20:00:00.000Z",
            "value": 82.83
          },
          {
            "time": "2026-10-19T20:00:00.000Z",
            "value": 84.46
          },
          {
            "time": "2026-10-20T20:00:00.000Z",
            "value": 82.7
          },
          {
            "time": "2026-10-21T20:00:00.000Z",
            "value": 86.14
          },
          {
            "time": "2026-10-22T20:00:00.000Z",
            "value": 81.35
          },
          {
            "time": "2026-10-23T20:00:00.000Z",
            "value": 83.14
          },
          {
            "time": "2026-10-26T20:00:00.000Z",
            "value": 84.07
          },
          {
            "time": "2026-10-27T20:00:00.000Z",
            "value": 87.67
          },
          {
            "time": "2026-10-28T20:00:00.000Z",
            "value": 94.73
          },
          {
            "time": "2026-10-29T20:00:00.000Z",
            "value": 93.14
          },
          {
            "time": "2026-10-30T20:00:00.000Z",
            "value": 87.81
          },
          {
            "time": "2026-11-02T20:00:00.000Z",
            "value": 86.99
          },
          {
            "time": "2026-11-03T20:00:00.000Z",
            "value": 85.51
          },
          {
            "time": "2026-11-04T20:00:00.000Z",
            "value": 82.79
          },
          {
            "time": "2026-11-05T20:00:00.000Z",
            "value": 72.53
          },
          {
            "time": "2026-11-06T20:00:00.000Z",
            "value": 69.62
          },
          {
            "time": "2026-11-09T20:00:00.000Z",
            "value": 71.85
          },
          {
            "time": "2026-11-10T20:00:00.000Z",
            "value": 73.98
          },
          {
            "time": "2026-11-11T20:00:00.000Z",
            "value": 79.48
          },
          {
            "time": "2026-11-12T20:00:00.000Z",
            "value": 78.63
          },
          {
            "time": "2026-11-13T20:00:00.000Z",
            "value": 76.58
          },
          {
            "time": "2026-11-16T20:00:00.000Z",
            "value": 71.34
          },
          {
            "time": "2026-11-17T20:00:00.000Z",
            "value": 70.17
          },
          {
            "time": "2026-11-18T20:00:00.000Z",
            "value": 71.41
          },
          {
            "time": "2026-11-19T20:00:00.000Z",
            "value": 72.14
          },
          {
            "time": "2026-11-20T20:00:00.000Z",
            "value": 65.43
          },
          {
            "time": "2026-11-23T20:00:00.000Z",
            "value": 69.03
          },
          {
            "time": "2026-11-24T20:00:00.000Z",
            "value": 68.42
          },
          {
            "time": "2026-11-25T20:00:00.000Z",
            "value": 63.07
          },
          {
            "time": "2026-11-26T20:00:00.000Z",
            "value": 63.93
          },
          {
            "time": "2026-11-27T20:00:00.000Z",
            "value": 67.52
          },
          {
            "time": "2026-11-30T20:00:00.000Z",
            "value": 73.83
          }
        ],
        "sourceLabel": "Yahoo Finance supplier basket",
        "sourceUrl": "https://finance.yahoo.com/",
        "historyStatus": "real-market-proxy"
      },
      {
        "id": "dram-contract-index",
        "label": "DRAM / DDR5 合約報價指數",
        "chain": "DRAM",
        "kind": "合約與現貨",
        "color": "#107c5c",
        "points": [
          {
            "time": "2026-11-01T10:10:00.000Z",
            "value": 100,
            "rawValue": 40.699
          },
          {
            "time": "2026-11-02T10:10:00.000Z",
            "value": 100.24,
            "rawValue": 40.796
          },
          {
            "time": "2026-11-03T10:10:00.000Z",
            "value": 100.45,
            "rawValue": 40.884
          },
          {
            "time": "2026-11-04T10:10:00.000Z",
            "value": 100.63,
            "rawValue": 40.955
          },
          {
            "time": "2026-11-05T10:10:00.000Z",
            "value": 100.75,
            "rawValue": 41.004
          },
          {
            "time": "2026-11-06T10:10:00.000Z",
            "value": 100.8,
            "rawValue": 41.026
          },
          {
            "time": "2026-11-07T10:10:00.000Z",
            "value": 100.79,
            "rawValue": 41.02
          },
          {
            "time": "2026-11-08T10:10:00.000Z",
            "value": 100.72,
            "rawValue": 40.991
          },
          {
            "time": "2026-11-09T10:10:00.000Z",
            "value": 100.59,
            "rawValue": 40.941
          },
          {
            "time": "2026-11-10T10:10:00.000Z",
            "value": 100.44,
            "rawValue": 40.879
          },
          {
            "time": "2026-11-11T10:10:00.000Z",
            "value": 100.28,
            "rawValue": 40.813
          },
          {
            "time": "2026-11-12T10:10:00.000Z",
            "value": 100.13,
            "rawValue": 40.753
          },
          {
            "time": "2026-11-13T10:10:00.000Z",
            "value": 100.02,
            "rawValue": 40.706
          },
          {
            "time": "2026-11-14T10:10:00.000Z",
            "value": 99.95,
            "rawValue": 40.679
          },
          {
            "time": "2026-11-15T10:10:00.000Z",
            "value": 99.95,
            "rawValue": 40.678
          },
          {
            "time": "2026-11-16T10:10:00.000Z",
            "value": 100.01,
            "rawValue": 40.704
          },
          {
            "time": "2026-11-17T10:10:00.000Z",
            "value": 100.14,
            "rawValue": 40.756
          },
          {
            "time": "2026-11-18T10:10:00.000Z",
            "value": 100.32,
            "rawValue": 40.831
          },
          {
            "time": "2026-11-19T10:10:00.000Z",
            "value": 100.54,
            "rawValue": 40.92
          },
          {
            "time": "2026-11-20T10:10:00.000Z",
            "value": 100.78,
            "rawValue": 41.018
          },
          {
            "time": "2026-11-21T10:10:00.000Z",
            "value": 101.02,
            "rawValue": 41.114
          },
          {
            "time": "2026-11-22T10:10:00.000Z",
            "value": 101.23,
            "rawValue": 41.2
          },
          {
            "time": "2026-11-23T10:10:00.000Z",
            "value": 101.4,
            "rawValue": 41.268
          },
          {
            "time": "2026-11-24T10:10:00.000Z",
            "value": 101.51,
            "rawValue": 41.313
          },
          {
            "time": "2026-11-25T10:10:00.000Z",
            "value": 101.55,
            "rawValue": 41.331
          },
          {
            "time": "2026-11-26T10:10:00.000Z",
            "value": 101.53,
            "rawValue": 41.322
          },
          {
            "time": "2026-11-27T10:10:00.000Z",
            "value": 101.45,
            "rawValue": 41.288
          },
          {
            "time": "2026-11-28T10:10:00.000Z",
            "value": 101.32,
            "rawValue": 41.237
          },
          {
            "time": "2026-11-29T10:10:00.000Z",
            "value": 101.16,
            "rawValue": 41.173
          },
          {
            "time": "2026-11-30T10:10:00.000Z",
            "value": 101,
            "rawValue": 41.108
          }
        ],
        "sourceLabel": "TrendForce DRAM Spot Price",
        "sourceUrl": "https://www.trendforce.com.tw/price/dram/mobileDram_contract",
        "historyStatus": "latest-plus-change"
      },
      {
        "id": "nand-contract-index",
        "label": "NAND 合約報價指數",
        "chain": "NAND",
        "kind": "合約價",
        "color": "#a86812",
        "points": [
          {
            "time": "2026-10-01T02:00:00.000Z",
            "value": 100,
            "rawValue": 30.608
          },
          {
            "time": "2026-10-02T02:00:00.000Z",
            "value": 100.2,
            "rawValue": 30.668
          },
          {
            "time": "2026-10-03T02:00:00.000Z",
            "value": 100.37,
            "rawValue": 30.722
          },
          {
            "time": "2026-10-04T02:00:00.000Z",
            "value": 100.51,
            "rawValue": 30.763
          },
          {
            "time": "2026-10-05T02:00:00.000Z",
            "value": 100.58,
            "rawValue": 30.786
          },
          {
            "time": "2026-10-06T02:00:00.000Z",
            "value": 100.6,
            "rawValue": 30.791
          },
          {
            "time": "2026-10-07T02:00:00.000Z",
            "value": 100.55,
            "rawValue": 30.775
          },
          {
            "time": "2026-10-08T02:00:00.000Z",
            "value": 100.43,
            "rawValue": 30.741
          },
          {
            "time": "2026-10-09T02:00:00.000Z",
            "value": 100.27,
            "rawValue": 30.692
          },
          {
            "time": "2026-10-10T02:00:00.000Z",
            "value": 100.08,
            "rawValue": 30.634
          },
          {
            "time": "2026-10-11T02:00:00.000Z",
            "value": 99.89,
            "rawValue": 30.573
          },
          {
            "time": "2026-10-12T02:00:00.000Z",
            "value": 99.7,
            "rawValue": 30.516
          },
          {
            "time": "2026-10-13T02:00:00.000Z",
            "value": 99.55,
            "rawValue": 30.469
          },
          {
            "time": "2026-10-14T02:00:00.000Z",
            "value": 99.44,
            "rawValue": 30.437
          },
          {
            "time": "2026-10-15T02:00:00.000Z",
            "value": 99.4,
            "rawValue": 30.425
          },
          {
            "time": "2026-10-16T02:00:00.000Z",
            "value": 99.42,
            "rawValue": 30.432
          },
          {
            "time": "2026-10-17T02:00:00.000Z",
            "value": 99.51,
            "rawValue": 30.459
          },
          {
            "time": "2026-10-18T02:00:00.000Z",
            "value": 99.65,
            "rawValue": 30.502
          },
          {
            "time": "2026-10-19T02:00:00.000Z",
            "value": 99.83,
            "rawValue": 30.557
          },
          {
            "time": "2026-10-20T02:00:00.000Z",
            "value": 100.03,
            "rawValue": 30.617
          },
          {
            "time": "2026-10-21T02:00:00.000Z",
            "value": 100.23,
            "rawValue": 30.677
          },
          {
            "time": "2026-10-22T02:00:00.000Z",
            "value": 100.4,
            "rawValue": 30.729
          },
          {
            "time": "2026-10-23T02:00:00.000Z",
            "value": 100.52,
            "rawValue": 30.767
          },
          {
            "time": "2026-10-24T02:00:00.000Z",
            "value": 100.59,
            "rawValue": 30.788
          },
          {
            "time": "2026-10-25T02:00:00.000Z",
            "value": 100.59,
            "rawValue": 30.79
          },
          {
            "time": "2026-10-26T02:00:00.000Z",
            "value": 100.53,
            "rawValue": 30.771
          },
          {
            "time": "2026-10-27T02:00:00.000Z",
            "value": 100.41,
            "rawValue": 30.734
          },
          {
            "time": "2026-10-28T02:00:00.000Z",
            "value": 100.25,
            "rawValue": 30.684
          },
          {
            "time": "2026-10-29T02:00:00.000Z",
            "value": 100.06,
            "rawValue": 30.625
          },
          {
            "time": "2026-10-30T02:00:00.000Z",
            "value": 99.86,
            "rawValue": 30.564
          }
        ],
        "sourceLabel": "TrendForce NAND Flash Contract Price",
        "sourceUrl": "https://www.trendforce.com.tw/price/flash/pcc_oem_ssd_contract",
        "historyStatus": "latest-plus-change"
      }
    ],
    "cycleAlerts": [
      {
        "id": "supplier-proxy-rollover",
        "title": "供應商股價代理先轉弱",
        "body": "HBM/記憶體供應商代理 20 日 -15.13%；若 TrendForce 價格仍強，代表股價可能先反映週期高點或估值壓力。",
        "score": 92.7,
        "severity": "high",
        "tone": "down",
        "metric": "20日 -15.13% / 5日 6.95%",
        "meaning": "股價領先價格轉弱，偏向見頂警示。",
        "sourceLabel": "Yahoo Finance supplier basket",
        "sourceUrl": "https://finance.yahoo.com/",
        "asOf": "2026-11-30T20:00:00.000Z"
      }
    ],
    "sources": [
      {
        "id": "trendforce-hbm-bulletin",
        "label": "TrendForce HBM Market Bulletin",
        "url": "https://www.trendforce.com/research/download/RP260513PF3",
        "status": "pass",
        "checkedAt": "2026-11-30T11:56:38.184Z",
        "sourceAsOf": "2026-05-12T16:00:00.000Z",
        "note": "Monthly HBM bulletin; public page shows highlights, full PDF requires purchase or membership"
      },
      {
        "id": "trendforce-dram-spot",
        "label": "TrendForce DRAM Spot Price",
        "url": "https://www.trendforce.com.tw/price/dram/mobileDram_contract",
        "status": "pass",
        "checkedAt": "2026-11-30T11:56:38.184Z",
        "sourceAsOf": "2026-11-30T10:10:00.000Z",
        "note": "TrendForce public price table"
      },
      {
        "id": "trendforce-dram-contract",
        "label": "TrendForce DRAM Contract Price",
        "url": "https://www.trendforce.com.tw/price/dram/mobileDram_contract",
        "status": "pass",
        "checkedAt": "2026-11-30T11:56:38.184Z",
        "sourceAsOf": "2026-10-30T07:00:00.000Z",
        "note": "TrendForce public price table"
      },
      {
        "id": "trendforce-nand-contract",
        "label": "TrendForce NAND Flash Contract Price",
        "url": "https://www.trendforce.com.tw/price/flash/pcc_oem_ssd_contract",
        "status": "pass",
        "checkedAt": "2026-11-30T11:56:38.184Z",
        "sourceAsOf": "2026-10-30T02:00:00.000Z",
        "note": "TrendForce public price table"
      },
      {
        "id": "trendforce-memory-wall",
        "label": "TrendForce Memory Wall Insight",
        "url": "https://www.trendforce.com.tw/insights/memory-wall",
        "status": "pass",
        "checkedAt": "2026-11-30T11:56:38.184Z",
        "sourceAsOf": "2026-01-15T16:00:00.000Z",
        "note": "HBM / DDR5 / AI inference chain thesis"
      },
      {
        "id": "trendforce-2q26-price-forecast",
        "label": "TrendForce 2Q26 Memory Price Forecast",
        "url": "https://www.trendforce.com/presscenter/news/20260331-12995.html",
        "status": "pass",
        "checkedAt": "2026-11-30T11:56:38.184Z",
        "sourceAsOf": "2026-03-30T16:00:00.000Z",
        "note": "DRAM 58-63% QoQ; NAND 70-75% QoQ forecast context"
      }
    ],
    "caveats": [
      "TrendForce 公開頁提供最新價、漲跌幅與部分走勢入口；完整歷史圖與報告細項需要登入、會員或付費權限。",
      "資料不足，無法確認有可公開自動抓取的 DDR / NAND / HBM 標準交易所期貨；本頁的期貨欄位以市場代理指數標示。",
      "HBM 沒有公開逐日合約價表，需用 TrendForce bulletin、供應商股價代理、AI GPU/ASIC 出貨與封裝產能交叉確認。"
    ]
  }
};
