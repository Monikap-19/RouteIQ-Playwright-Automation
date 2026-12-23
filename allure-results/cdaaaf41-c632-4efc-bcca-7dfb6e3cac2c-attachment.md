# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> After login >> Dashboard >> Fleet Management >> Negative - home terminal should not be empty @negative @defect
- Location: tests\fleet.spec.js:156:7

# Error details

```
TimeoutError: locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for getByText('Fleet Management', { exact: true }).first()

```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - generic [ref=e6]:
        - link [ref=e7] [cursor=pointer]:
          - /url: /auth/login
        - navigation [ref=e19]:
          - link "Profile" [ref=e20] [cursor=pointer]:
            - /url: /auth/onboarding
          - link "Fleet" [ref=e21] [cursor=pointer]:
            - /url: ""
          - link "Territories" [ref=e22] [cursor=pointer]:
            - /url: /auth/onboarding/territories
          - link "Integrations" [ref=e23] [cursor=pointer]:
            - /url: /auth/onboarding/integrations
      - link "Save and exit" [ref=e25] [cursor=pointer]:
        - /url: /auth
  - generic [ref=e29]:
    - region "Notifications Alt+T"
    - main [ref=e30]:
      - generic [ref=e31]:
        - complementary [ref=e32]:
          - generic [ref=e33]:
            - generic [ref=e34]:
              - generic [ref=e35]: Setup progress
              - generic [ref=e36]: 2 / 4
            - list [ref=e39]:
              - listitem [ref=e40] [cursor=pointer]:
                - generic [ref=e41]: ✓
                - generic [ref=e42]:
                  - heading "Organization & branches" [level=4] [ref=e43]
                  - paragraph [ref=e44]: Shree Freight Logistics Pvt Ltd
              - listitem [ref=e45] [cursor=pointer]:
                - generic [ref=e46]: "2"
                - generic [ref=e47]:
                  - heading "Fleet & vehicles" [level=4] [ref=e48]
                  - paragraph [ref=e49]: Vehicle types, registration & load
                  - generic [ref=e50]: ➔ CURRENT STEP
              - listitem [ref=e51] [cursor=pointer]:
                - generic [ref=e52]: "3"
                - generic [ref=e53]:
                  - heading "Users & roles" [level=4] [ref=e54]
                  - paragraph [ref=e55]: Dispatchers, fleet admins & driver assignments
              - listitem [ref=e56] [cursor=pointer]:
                - generic [ref=e57]: "4"
                - generic [ref=e58]:
                  - heading "Roles & Permission" [level=4] [ref=e59]
                  - paragraph [ref=e60]: Dispatchers
          - generic [ref=e61]:
            - paragraph [ref=e69]: Need Privisional help?
            - generic [ref=e70]:
              - text: Contact
              - link "onboard@routeiq.com" [ref=e71] [cursor=pointer]:
                - /url: mailto:onboard@routeiq.com
              - text: or Ping regional support desk.
        - generic [ref=e73]:
          - generic [ref=e74]:
            - heading "Configure your fleet & vehicles" [level=2] [ref=e75]
            - paragraph [ref=e76]: Add operational vehicles, payload limits, and telematics profiles.
          - generic [ref=e77]:
            - paragraph [ref=e78]: FLEET OPERAIONAL TIER
            - generic [ref=e79]:
              - button "20-35 Vehicles" [ref=e80] [cursor=pointer]
              - button "36-50 Vehicles" [ref=e87] [cursor=pointer]
              - button "Custom Fleet" [ref=e94] [cursor=pointer]
          - generic [ref=e99]:
            - generic [ref=e100]:
              - paragraph [ref=e101]: Configured Starter Vehicles
              - generic [ref=e102]: 3 OF 32 SEEDED
            - generic [ref=e103]:
              - button "Add vehicle" [ref=e104] [cursor=pointer]
              - button "Bulk Import" [ref=e107] [cursor=pointer]
          - table [ref=e113]:
            - rowgroup [ref=e114]:
              - row [ref=e115]:
                - columnheader "Reg. plate" [ref=e116]
                - columnheader "Model & payload" [ref=e117]
                - columnheader "Fuel Type" [ref=e118]
                - columnheader "Body type" [ref=e119]
                - columnheader "Telematics" [ref=e120]
                - columnheader "Actions" [ref=e121]
            - rowgroup [ref=e122]:
              - row [ref=e123]:
                - cell [ref=e124]:
                  - generic [ref=e126]:
                    - img "IND vehicle registration mark" [ref=e127]:
                      - generic [ref=e136]: IND
                    - text: TN-98-OD-0835
                - cell "A (3.6 Ton)" [ref=e137]
                - cell "Diesel" [ref=e138]
                - cell "Refrigerated" [ref=e139]
                - cell "CELLULAR" [ref=e140]
                - cell [ref=e141]:
                  - button [ref=e142] [cursor=pointer]
              - row [ref=e148]:
                - cell [ref=e149]:
                  - generic [ref=e151]:
                    - img "IND vehicle registration mark" [ref=e152]:
                      - generic [ref=e161]: IND
                    - text: TN-09-BY-2868
                - cell "qywreqte553562@@@ (3.6 Ton)" [ref=e162]
                - cell "Diesel" [ref=e163]
                - cell "Refrigerated" [ref=e164]
                - cell "CELLULAR" [ref=e165]
                - cell [ref=e166]:
                  - button [ref=e167] [cursor=pointer]
              - row [ref=e173]:
                - cell [ref=e174]:
                  - generic [ref=e176]:
                    - img "IND vehicle registration mark" [ref=e177]:
                      - generic [ref=e186]: IND
                    - text: TN-26-TR-1304
                - cell "11232221221 (3.6 Ton)" [ref=e187]
                - cell "Diesel" [ref=e188]
                - cell "Refrigerated" [ref=e189]
                - cell "CELLULAR" [ref=e190]
                - cell [ref=e191]:
                  - button [ref=e192] [cursor=pointer]
              - row [ref=e198]:
                - cell [ref=e199]:
                  - generic [ref=e201]:
                    - img "IND vehicle registration mark" [ref=e202]:
                      - generic [ref=e211]: IND
                    - text: TN-77-BE-2707
                - cell "@&@ (3.6 Ton)" [ref=e212]
                - cell "Diesel" [ref=e213]
                - cell "Refrigerated" [ref=e214]
                - cell "CELLULAR" [ref=e215]
                - cell [ref=e216]:
                  - button [ref=e217] [cursor=pointer]
              - row [ref=e223]:
                - cell [ref=e224]:
                  - generic [ref=e226]:
                    - img "IND vehicle registration mark" [ref=e227]:
                      - generic [ref=e236]: IND
                    - text: TN-82-YT-7677
                - cell "A (2.6 Ton)" [ref=e237]
                - cell "Diesel" [ref=e238]
                - cell "Dry Van" [ref=e239]
                - cell "((•)) ACTIVE GPS" [ref=e240]
                - cell [ref=e241]:
                  - button [ref=e242] [cursor=pointer]
              - row [ref=e248]:
                - cell [ref=e249]:
                  - generic [ref=e251]:
                    - img "IND vehicle registration mark" [ref=e252]:
                      - generic [ref=e261]: IND
                    - text: TN-04-LJ-9020
                - cell "qywreqte553562@##@ (3.6 Ton)" [ref=e262]
                - cell "Diesel" [ref=e263]
                - cell "Dry Van" [ref=e264]
                - cell "((•)) ACTIVE GPS" [ref=e265]
                - cell [ref=e266]:
                  - button [ref=e267] [cursor=pointer]
              - row [ref=e273]:
                - cell [ref=e274]:
                  - generic [ref=e276]:
                    - img "IND vehicle registration mark" [ref=e277]:
                      - generic [ref=e286]: IND
                    - text: TN-09-NH-8292
                - cell "11232221221 (3.5 Ton)" [ref=e287]
                - cell "Diesel" [ref=e288]
                - cell "Dry Van" [ref=e289]
                - cell "((•)) ACTIVE GPS" [ref=e290]
                - cell [ref=e291]:
                  - button [ref=e292] [cursor=pointer]
              - row [ref=e298]:
                - cell [ref=e299]:
                  - generic [ref=e301]:
                    - img "IND vehicle registration mark" [ref=e302]:
                      - generic [ref=e311]: IND
                    - text: TN-90-LK-0010
                - cell "@#$@ (3.5 Ton)" [ref=e312]
                - cell "CNG" [ref=e313]
                - cell "Dry Van" [ref=e314]
                - cell "((•)) ACTIVE GPS" [ref=e315]
                - cell [ref=e316]:
                  - button [ref=e317] [cursor=pointer]
              - row [ref=e323]:
                - cell [ref=e324]:
                  - generic [ref=e326]:
                    - img "IND vehicle registration mark" [ref=e327]:
                      - generic [ref=e336]: IND
                    - text: HK-00-0099
                - cell "Tata Sumo (2.9 Ton)" [ref=e337]
                - cell "Diesel" [ref=e338]
                - cell "Refrigerated" [ref=e339]
                - cell "CELLULAR" [ref=e340]
                - cell [ref=e341]:
                  - button [ref=e342] [cursor=pointer]
              - row [ref=e348]:
                - cell [ref=e349]:
                  - generic [ref=e351]:
                    - img "IND vehicle registration mark" [ref=e352]:
                      - generic [ref=e361]: IND
                    - text: HK-00-0000
                - cell "Tata Sumo (2.9 Ton)" [ref=e362]
                - cell "Diesel" [ref=e363]
                - cell "Refrigerated" [ref=e364]
                - cell "CELLULAR" [ref=e365]
                - cell [ref=e366]:
                  - button [ref=e367] [cursor=pointer]
              - row [ref=e373]:
                - cell [ref=e374]:
                  - generic [ref=e376]:
                    - img "IND vehicle registration mark" [ref=e377]:
                      - generic [ref=e386]: IND
                    - text: TN-77
                - cell "Tata Sumo (2.9 Ton)" [ref=e387]
                - cell "Diesel" [ref=e388]
                - cell "Refrigerated" [ref=e389]
                - cell "CELLULAR" [ref=e390]
                - cell [ref=e391]:
                  - button [ref=e392] [cursor=pointer]
              - row [ref=e398]:
                - cell [ref=e399]:
                  - generic [ref=e401]:
                    - img "IND vehicle registration mark" [ref=e402]:
                      - generic [ref=e411]: IND
                    - text: TN-09-MK
                - cell "Tata Sumo (2.9 Ton)" [ref=e412]
                - cell "Diesel" [ref=e413]
                - cell "Refrigerated" [ref=e414]
                - cell "CELLULAR" [ref=e415]
                - cell [ref=e416]:
                  - button [ref=e417] [cursor=pointer]
              - row [ref=e423]:
                - cell [ref=e424]:
                  - generic [ref=e426]:
                    - img "IND vehicle registration mark" [ref=e427]:
                      - generic [ref=e436]: IND
                    - text: GH-00-0000
                - cell "ACE (35 Ton)" [ref=e437]
                - cell "Diesel" [ref=e438]
                - cell "Dry Van" [ref=e439]
                - cell "((•)) ACTIVE GPS" [ref=e440]
                - cell [ref=e441]:
                  - button [ref=e442] [cursor=pointer]
              - row [ref=e448]:
                - cell [ref=e449]:
                  - generic [ref=e451]:
                    - img "IND vehicle registration mark" [ref=e452]:
                      - generic [ref=e461]: IND
                    - text: TN-89
                - cell "Eicher (2.4 Ton)" [ref=e462]
                - cell "Diesel" [ref=e463]
                - cell "Dry Van" [ref=e464]
                - cell "((•)) ACTIVE GPS" [ref=e465]
                - cell [ref=e466]:
                  - button [ref=e467] [cursor=pointer]
              - row [ref=e473]:
                - cell [ref=e474]:
                  - generic [ref=e476]:
                    - img "IND vehicle registration mark" [ref=e477]:
                      - generic [ref=e486]: IND
                    - text: TN-09-AB
                - cell "Tata Ace Gold (20 Ton)" [ref=e487]
                - cell "Diesel" [ref=e488]
                - cell "Dry Van" [ref=e489]
                - cell "((•)) ACTIVE GPS" [ref=e490]
                - cell [ref=e491]:
                  - button [ref=e492] [cursor=pointer]
              - row [ref=e498]:
                - cell [ref=e499]:
                  - generic [ref=e501]:
                    - img "IND vehicle registration mark" [ref=e502]:
                      - generic [ref=e511]: IND
                    - text: MH-04-JK-5514
                - cell "Eicher Pro 2051 (20 kg)" [ref=e512]
                - cell "Diesel" [ref=e513]
                - cell "Dry Van" [ref=e514]
                - cell "III OBD-II" [ref=e515]
                - cell [ref=e516]:
                  - button [ref=e517] [cursor=pointer]
              - row [ref=e523]:
                - cell [ref=e524]:
                  - generic [ref=e526]:
                    - img "IND vehicle registration mark" [ref=e527]:
                      - generic [ref=e536]: IND
                    - text: TN-70-TK-9051
                - cell "Tata Ace (2.5 Ton)" [ref=e537]
                - cell "CNG" [ref=e538]
                - cell "Open Body" [ref=e539]
                - cell "CELLULAR" [ref=e540]
                - cell [ref=e541]:
                  - button [ref=e542] [cursor=pointer]
              - row [ref=e548]:
                - cell [ref=e549]:
                  - generic [ref=e551]:
                    - img "IND vehicle registration mark" [ref=e552]:
                      - generic [ref=e561]: IND
                    - text: TN-46-RX-2913
                - cell "Tata Ace (2.5 Ton)" [ref=e562]
                - cell "CNG" [ref=e563]
                - cell "Open Body" [ref=e564]
                - cell "((•)) ACTIVE GPS" [ref=e565]
                - cell [ref=e566]:
                  - button [ref=e567] [cursor=pointer]
              - row [ref=e573]:
                - cell [ref=e574]:
                  - generic [ref=e576]:
                    - img "IND vehicle registration mark" [ref=e577]:
                      - generic [ref=e586]: IND
                    - text: TN-03-WI-5973
                - cell "Tata Ace (2.5 Ton)" [ref=e587]
                - cell "CNG" [ref=e588]
                - cell "Dry Van" [ref=e589]
                - cell "((•)) ACTIVE GPS" [ref=e590]
                - cell [ref=e591]:
                  - button [ref=e592] [cursor=pointer]
              - row [ref=e598]:
                - cell [ref=e599]:
                  - generic [ref=e601]:
                    - img "IND vehicle registration mark" [ref=e602]:
                      - generic [ref=e611]: IND
                    - text: TN-34-AR-1832
                - cell "Tata Ace (2.5 Ton)" [ref=e612]
                - cell "CNG" [ref=e613]
                - cell "Dry Van" [ref=e614]
                - cell "((•)) ACTIVE GPS" [ref=e615]
                - cell [ref=e616]:
                  - button [ref=e617] [cursor=pointer]
              - row [ref=e623]:
                - cell [ref=e624]:
                  - generic [ref=e626]:
                    - img "IND vehicle registration mark" [ref=e627]:
                      - generic [ref=e636]: IND
                    - text: TN-89-KN-3932
                - cell "Tata maximo (400 Ton)" [ref=e637]
                - cell "Diesel" [ref=e638]
                - cell "Dry Van" [ref=e639]
                - cell "((•)) ACTIVE GPS" [ref=e640]
                - cell [ref=e641]:
                  - button [ref=e642] [cursor=pointer]
              - row [ref=e648]:
                - cell [ref=e649]:
                  - generic [ref=e651]:
                    - img "IND vehicle registration mark" [ref=e652]:
                      - generic [ref=e661]: IND
                    - text: TN-56-JN-1223
                - cell "Tata sumo (999 Ton)" [ref=e662]
                - cell "CNG" [ref=e663]
                - cell "Dry Van" [ref=e664]
                - cell "((•)) ACTIVE GPS" [ref=e665]
                - cell [ref=e666]:
                  - button [ref=e667] [cursor=pointer]
              - row [ref=e673]:
                - cell [ref=e674]:
                  - generic [ref=e676]:
                    - img "IND vehicle registration mark" [ref=e677]:
                      - generic [ref=e686]: IND
                    - text: TN-99-AK-1349
                - cell "Tata maximo (200 Ton)" [ref=e687]
                - cell "CNG" [ref=e688]
                - cell "Refrigerated" [ref=e689]
                - cell "III OBD-II" [ref=e690]
                - cell [ref=e691]:
                  - button [ref=e692] [cursor=pointer]
              - row [ref=e698]:
                - cell [ref=e699]:
                  - generic [ref=e701]:
                    - img "IND vehicle registration mark" [ref=e702]:
                      - generic [ref=e711]: IND
                    - text: MH-32-780
                - cell "2029 (20 kg)" [ref=e712]
                - cell "Diesel" [ref=e713]
                - cell "Dry Van" [ref=e714]
                - cell "III OBD-II" [ref=e715]
                - cell [ref=e716]:
                  - button [ref=e717] [cursor=pointer]
              - row [ref=e723]:
                - cell [ref=e724]:
                  - generic [ref=e726]:
                    - img "IND vehicle registration mark" [ref=e727]:
                      - generic [ref=e736]: IND
                    - text: MH-32-782
                - cell "2029 (20 kg)" [ref=e737]
                - cell "Diesel" [ref=e738]
                - cell "Dry Van" [ref=e739]
                - cell "III OBD-II" [ref=e740]
                - cell [ref=e741]:
                  - button [ref=e742] [cursor=pointer]
              - row [ref=e748]:
                - cell [ref=e749]:
                  - generic [ref=e751]:
                    - img "IND vehicle registration mark" [ref=e752]:
                      - generic [ref=e761]: IND
                    - text: TN-90-LK-0902
                - cell "Tata Maximo (2.5 Ton)" [ref=e762]
                - cell "EV" [ref=e763]
                - cell "Open Body" [ref=e764]
                - cell "III OBD-II" [ref=e765]
                - cell [ref=e766]:
                  - button [ref=e767] [cursor=pointer]
              - row [ref=e773]:
                - cell [ref=e774]:
                  - generic [ref=e776]:
                    - img "IND vehicle registration mark" [ref=e777]:
                      - generic [ref=e786]: IND
                    - text: TN-89-KL-7829
                - cell "Maximo (2 Ton)" [ref=e787]
                - cell "Diesel" [ref=e788]
                - cell "Dry Van" [ref=e789]
                - cell "((•)) ACTIVE GPS" [ref=e790]
                - cell [ref=e791]:
                  - button [ref=e792] [cursor=pointer]
              - row [ref=e798]:
                - cell [ref=e799]:
                  - generic [ref=e801]:
                    - img "IND vehicle registration mark" [ref=e802]:
                      - generic [ref=e811]: IND
                    - text: TN-09-JK-9845
                - cell "Tata ACE (3 Ton)" [ref=e812]
                - cell "CNG" [ref=e813]
                - cell "Dry Van" [ref=e814]
                - cell "((•)) ACTIVE GPS" [ref=e815]
                - cell [ref=e816]:
                  - button [ref=e817] [cursor=pointer]
              - row [ref=e823]:
                - cell [ref=e824]:
                  - generic [ref=e826]:
                    - img "IND vehicle registration mark" [ref=e827]:
                      - generic [ref=e836]: IND
                    - text: TN-76-LK-8829
                - cell "ueyue@#@ (26 kg)" [ref=e837]
                - cell "Diesel" [ref=e838]
                - cell "Dry Van" [ref=e839]
                - cell "III OBD-II" [ref=e840]
                - cell [ref=e841]:
                  - button [ref=e842] [cursor=pointer]
              - row [ref=e848]:
                - cell [ref=e849]:
                  - generic [ref=e851]:
                    - img "IND vehicle registration mark" [ref=e852]:
                      - generic [ref=e861]: IND
                    - text: TN-80-KL-0922
                - cell "77585443 (1 Ton)" [ref=e862]
                - cell "CNG" [ref=e863]
                - cell "Dry Van" [ref=e864]
                - cell "((•)) ACTIVE GPS" [ref=e865]
                - cell [ref=e866]:
                  - button [ref=e867] [cursor=pointer]
              - row [ref=e873]:
                - cell [ref=e874]:
                  - generic [ref=e876]:
                    - img "IND vehicle registration mark" [ref=e877]:
                      - generic [ref=e886]: IND
                    - text: TN-18-KL-0920
                - cell "Mini truck (999.999 Ton)" [ref=e887]
                - cell "CNG" [ref=e888]
                - cell "Dry Van" [ref=e889]
                - cell "((•)) ACTIVE GPS" [ref=e890]
                - cell [ref=e891]:
                  - button [ref=e892] [cursor=pointer]
              - row [ref=e898]:
                - cell [ref=e899]:
                  - generic [ref=e901]:
                    - img "IND vehicle registration mark" [ref=e902]:
                      - generic [ref=e911]: IND
                    - text: TN-17
                - cell "Mini truck (1.3 Ton)" [ref=e912]
                - cell "CNG" [ref=e913]
                - cell "Dry Van" [ref=e914]
                - cell "((•)) ACTIVE GPS" [ref=e915]
                - cell [ref=e916]:
                  - button [ref=e917] [cursor=pointer]
              - row [ref=e923]:
                - cell [ref=e924]:
                  - generic [ref=e926]:
                    - img "IND vehicle registration mark" [ref=e927]:
                      - generic [ref=e936]: IND
                    - text: TN-09-UI-6887
                - cell "123456 (2 Ton)" [ref=e937]
                - cell "Diesel" [ref=e938]
                - cell "Tanker" [ref=e939]
                - cell "III OBD-II" [ref=e940]
                - cell [ref=e941]:
                  - button [ref=e942] [cursor=pointer]
              - row [ref=e948]:
                - cell [ref=e949]:
                  - generic [ref=e951]:
                    - img "IND vehicle registration mark" [ref=e952]:
                      - generic [ref=e961]: IND
                    - text: TN-55-KG-9393
                - cell "Tata Heavy (2.9 Ton)" [ref=e962]
                - cell "Diesel" [ref=e963]
                - cell "Dry Van" [ref=e964]
                - cell "III OBD-II" [ref=e965]
                - cell [ref=e966]:
                  - button [ref=e967] [cursor=pointer]
              - row [ref=e973]:
                - cell [ref=e974]:
                  - generic [ref=e976]:
                    - img "IND vehicle registration mark" [ref=e977]:
                      - generic [ref=e986]: IND
                    - text: TN-99-TG-9055
                - cell "Tata ace (1 Ton)" [ref=e987]
                - cell "CNG" [ref=e988]
                - cell "Refrigerated" [ref=e989]
                - cell "III OBD-II" [ref=e990]
                - cell [ref=e991]:
                  - button [ref=e992] [cursor=pointer]
              - row [ref=e998]:
                - cell [ref=e999]:
                  - generic [ref=e1001]:
                    - img "IND vehicle registration mark" [ref=e1002]:
                      - generic [ref=e1011]: IND
                    - text: TN-93-HU-9020
                - cell "Suzuki pro xl (4 Ton)" [ref=e1012]
                - cell "Diesel" [ref=e1013]
                - cell "Dry Van" [ref=e1014]
                - cell "((•)) ACTIVE GPS" [ref=e1015]
                - cell [ref=e1016]:
                  - button [ref=e1017] [cursor=pointer]
              - row [ref=e1023]:
                - cell [ref=e1024]:
                  - generic [ref=e1026]:
                    - img "IND vehicle registration mark" [ref=e1027]:
                      - generic [ref=e1036]: IND
                    - text: TN-71-NG-2313
                - cell "Tata classic (3.5 Ton)" [ref=e1037]
                - cell "EV" [ref=e1038]
                - cell "Tanker" [ref=e1039]
                - cell "((•)) ACTIVE GPS" [ref=e1040]
                - cell [ref=e1041]:
                  - button [ref=e1042] [cursor=pointer]
              - row [ref=e1048]:
                - cell [ref=e1049]:
                  - generic [ref=e1051]:
                    - img "IND vehicle registration mark" [ref=e1052]:
                      - generic [ref=e1061]: IND
                    - text: TN-05-GH-3032
                - cell "Eicher (3 Ton)" [ref=e1062]
                - cell "CNG" [ref=e1063]
                - cell "Refrigerated" [ref=e1064]
                - cell "((•)) ACTIVE GPS" [ref=e1065]
                - cell [ref=e1066]:
                  - button [ref=e1067] [cursor=pointer]
              - row [ref=e1073]:
                - cell [ref=e1074]:
                  - generic [ref=e1076]:
                    - img "IND vehicle registration mark" [ref=e1077]:
                      - generic [ref=e1086]: IND
                    - text: TN-55-JB-0839
                - cell "Tata Heavy (2.9 Ton)" [ref=e1087]
                - cell "Diesel" [ref=e1088]
                - cell "Dry Van" [ref=e1089]
                - cell "III OBD-II" [ref=e1090]
                - cell [ref=e1091]:
                  - button [ref=e1092] [cursor=pointer]
              - row [ref=e1098]:
                - cell [ref=e1099]:
                  - generic [ref=e1101]:
                    - img "IND vehicle registration mark" [ref=e1102]:
                      - generic [ref=e1111]: IND
                    - text: TN-56-DR-9231
                - cell "Tata maxi (3 Ton)" [ref=e1112]
                - cell "CNG" [ref=e1113]
                - cell "Dry Van" [ref=e1114]
                - cell "((•)) ACTIVE GPS" [ref=e1115]
                - cell [ref=e1116]:
                  - button [ref=e1117] [cursor=pointer]
              - row [ref=e1123]:
                - cell [ref=e1124]:
                  - generic [ref=e1126]:
                    - img "IND vehicle registration mark" [ref=e1127]:
                      - generic [ref=e1136]: IND
                    - text: TN-77-KG-8349
                - cell "Tata XL (2.4 Ton)" [ref=e1137]
                - cell "CNG" [ref=e1138]
                - cell "Tanker" [ref=e1139]
                - cell "III OBD-II" [ref=e1140]
                - cell [ref=e1141]:
                  - button [ref=e1142] [cursor=pointer]
              - row [ref=e1148]:
                - cell [ref=e1149]:
                  - generic [ref=e1151]:
                    - img "IND vehicle registration mark" [ref=e1152]:
                      - generic [ref=e1161]: IND
                    - text: TN-93-HU-3292
                - cell "Suzuki pro xl (4 Ton)" [ref=e1162]
                - cell "Diesel" [ref=e1163]
                - cell "Dry Van" [ref=e1164]
                - cell "((•)) ACTIVE GPS" [ref=e1165]
                - cell [ref=e1166]:
                  - button [ref=e1167] [cursor=pointer]
              - row [ref=e1173]:
                - cell [ref=e1174]:
                  - generic [ref=e1176]:
                    - img "IND vehicle registration mark" [ref=e1177]:
                      - generic [ref=e1186]: IND
                    - text: TN-07-BG-8900
                - cell "Toyoto hilux (1.3 Ton)" [ref=e1187]
                - cell "CNG" [ref=e1188]
                - cell "Dry Van" [ref=e1189]
                - cell "((•)) ACTIVE GPS" [ref=e1190]
                - cell [ref=e1191]:
                  - button [ref=e1192] [cursor=pointer]
              - row [ref=e1198]:
                - cell [ref=e1199]:
                  - generic [ref=e1201]:
                    - img "IND vehicle registration mark" [ref=e1202]:
                      - generic [ref=e1211]: IND
                    - text: TN-06-PL-8946
                - cell "Mahindra XL (2 Ton)" [ref=e1212]
                - cell "EV" [ref=e1213]
                - cell "Tanker" [ref=e1214]
                - cell "III OBD-II" [ref=e1215]
                - cell [ref=e1216]:
                  - button [ref=e1217] [cursor=pointer]
              - row [ref=e1223]:
                - cell [ref=e1224]:
                  - generic [ref=e1226]:
                    - img "IND vehicle registration mark" [ref=e1227]:
                      - generic [ref=e1236]: IND
                    - text: TN-94-TG-3298
                - cell "Tata ace (1 Ton)" [ref=e1237]
                - cell "CNG" [ref=e1238]
                - cell "Refrigerated" [ref=e1239]
                - cell "III OBD-II" [ref=e1240]
                - cell [ref=e1241]:
                  - button [ref=e1242] [cursor=pointer]
              - row [ref=e1248]:
                - cell [ref=e1249]:
                  - generic [ref=e1251]:
                    - img "IND vehicle registration mark" [ref=e1252]:
                      - generic [ref=e1261]: IND
                    - text: TN-91-KH-0201
                - cell "Tata maximo (1.5 Ton)" [ref=e1262]
                - cell "Diesel" [ref=e1263]
                - cell "Dry Van" [ref=e1264]
                - cell "((•)) ACTIVE GPS" [ref=e1265]
                - cell [ref=e1266]:
                  - button [ref=e1267] [cursor=pointer]
              - row [ref=e1273]:
                - cell [ref=e1274]:
                  - generic [ref=e1276]:
                    - img "IND vehicle registration mark" [ref=e1277]:
                      - generic [ref=e1286]: IND
                    - text: TN09CH8865
                - cell "TataAce2026 (200 kg)" [ref=e1287]
                - cell "Diesel" [ref=e1288]
                - cell "Open Body" [ref=e1289]
                - cell "III OBD-II" [ref=e1290]
                - cell [ref=e1291]:
                  - button [ref=e1292] [cursor=pointer]
              - row [ref=e1298]:
                - cell [ref=e1299]:
                  - generic [ref=e1301]:
                    - img "IND vehicle registration mark" [ref=e1302]:
                      - generic [ref=e1311]: IND
                    - text: TN09CH8765
                - cell "TataAce2026 (100 kg)" [ref=e1312]
                - cell "CNG" [ref=e1313]
                - cell "Dry Van" [ref=e1314]
                - cell "((•)) ACTIVE GPS" [ref=e1315]
                - cell [ref=e1316]:
                  - button [ref=e1317] [cursor=pointer]
              - row [ref=e1323]:
                - cell [ref=e1324]:
                  - generic [ref=e1326]:
                    - img "IND vehicle registration mark" [ref=e1327]:
                      - generic [ref=e1336]: IND
                    - text: TN-09-JK-3422
                - cell "Mini truck (1.3 Ton)" [ref=e1337]
                - cell "CNG" [ref=e1338]
                - cell "Dry Van" [ref=e1339]
                - cell "((•)) ACTIVE GPS" [ref=e1340]
                - cell [ref=e1341]:
                  - button [ref=e1342] [cursor=pointer]
              - row [ref=e1348]:
                - cell [ref=e1349]:
                  - generic [ref=e1351]:
                    - img "IND vehicle registration mark" [ref=e1352]:
                      - generic [ref=e1361]: IND
                    - text: TN-06-MH-5868
                - cell "Tata Ace Gold (80 kg)" [ref=e1362]
                - cell "CNG" [ref=e1363]
                - cell "Flatbed" [ref=e1364]
                - cell "III OBD-II" [ref=e1365]
                - cell [ref=e1366]:
                  - button [ref=e1367] [cursor=pointer]
              - row [ref=e1373]:
                - cell [ref=e1374]:
                  - generic [ref=e1376]:
                    - img "IND vehicle registration mark" [ref=e1377]:
                      - generic [ref=e1386]: IND
                    - text: KL-30-HJ-3913
                - cell "Eicher max (40 kg)" [ref=e1387]
                - cell "Diesel" [ref=e1388]
                - cell "Open Body" [ref=e1389]
                - cell "III OBD-II" [ref=e1390]
                - cell [ref=e1391]:
                  - button [ref=e1392] [cursor=pointer]
              - row [ref=e1398]:
                - cell [ref=e1399]:
                  - generic [ref=e1401]:
                    - img "IND vehicle registration mark" [ref=e1402]:
                      - generic [ref=e1411]: IND
                    - text: MH-89-UH-9076
                - cell "Eicher Pro (100 kg)" [ref=e1412]
                - cell "Diesel" [ref=e1413]
                - cell "Dry Van" [ref=e1414]
                - cell "III OBD-II" [ref=e1415]
                - cell [ref=e1416]:
                  - button [ref=e1417] [cursor=pointer]
              - row [ref=e1423]:
                - cell [ref=e1424]:
                  - generic [ref=e1426]:
                    - img "IND vehicle registration mark" [ref=e1427]:
                      - generic [ref=e1436]: IND
                    - text: TN1AB1239
                - cell "Tata Ace Gold (1.5 Ton)" [ref=e1437]
                - cell "Diesel" [ref=e1438]
                - cell "Dry Van" [ref=e1439]
                - cell "((•)) ACTIVE GPS" [ref=e1440]
                - cell [ref=e1441]:
                  - button [ref=e1442] [cursor=pointer]
              - row [ref=e1448]:
                - cell [ref=e1449]:
                  - generic [ref=e1451]:
                    - img "IND vehicle registration mark" [ref=e1452]:
                      - generic [ref=e1461]: IND
                    - text: TN91AB1239
                - cell "Tata Ace Gold (1.5 Ton)" [ref=e1462]
                - cell "Diesel" [ref=e1463]
                - cell "Dry Van" [ref=e1464]
                - cell "((•)) ACTIVE GPS" [ref=e1465]
                - cell [ref=e1466]:
                  - button [ref=e1467] [cursor=pointer]
              - row [ref=e1473]:
                - cell [ref=e1474]:
                  - generic [ref=e1476]:
                    - img "IND vehicle registration mark" [ref=e1477]:
                      - generic [ref=e1486]: IND
                    - text: TN9AB1239
                - cell "Tata Ace Gold (1.5 Ton)" [ref=e1487]
                - cell "Diesel" [ref=e1488]
                - cell "Dry Van" [ref=e1489]
                - cell "((•)) ACTIVE GPS" [ref=e1490]
                - cell [ref=e1491]:
                  - button [ref=e1492] [cursor=pointer]
              - row [ref=e1498]:
                - cell [ref=e1499]:
                  - generic [ref=e1501]:
                    - img "IND vehicle registration mark" [ref=e1502]:
                      - generic [ref=e1511]: IND
                    - text: TN09AB1139
                - cell "Tata Ace Gold (1.5 Ton)" [ref=e1512]
                - cell "Diesel" [ref=e1513]
                - cell "Dry Van" [ref=e1514]
                - cell "((•)) ACTIVE GPS" [ref=e1515]
                - cell [ref=e1516]:
                  - button [ref=e1517] [cursor=pointer]
              - row [ref=e1523]:
                - cell [ref=e1524]:
                  - generic [ref=e1526]:
                    - img "IND vehicle registration mark" [ref=e1527]:
                      - generic [ref=e1536]: IND
                    - text: TN09AB1239
                - cell "Tata Ace Gold (1.5 Ton)" [ref=e1537]
                - cell "Diesel" [ref=e1538]
                - cell "Dry Van" [ref=e1539]
                - cell "((•)) ACTIVE GPS" [ref=e1540]
                - cell [ref=e1541]:
                  - button [ref=e1542] [cursor=pointer]
              - row [ref=e1548]:
                - cell [ref=e1549]:
                  - generic [ref=e1551]:
                    - img "IND vehicle registration mark" [ref=e1552]:
                      - generic [ref=e1561]: IND
                    - text: TN-05-KL-9202
                - cell "Eicher pro (15 Ton)" [ref=e1562]
                - cell "Diesel" [ref=e1563]
                - cell "Dry Van" [ref=e1564]
                - cell "((•)) ACTIVE GPS" [ref=e1565]
                - cell [ref=e1566]:
                  - button [ref=e1567] [cursor=pointer]
              - row [ref=e1573]:
                - cell [ref=e1574]:
                  - generic [ref=e1576]:
                    - img "IND vehicle registration mark" [ref=e1577]:
                      - generic [ref=e1586]: IND
                    - text: TN-92-YT-8883
                - cell "Tata mini (15 Ton)" [ref=e1587]
                - cell "Diesel" [ref=e1588]
                - cell "Dry Van" [ref=e1589]
                - cell "((•)) ACTIVE GPS" [ref=e1590]
                - cell [ref=e1591]:
                  - button [ref=e1592] [cursor=pointer]
              - row [ref=e1598]:
                - cell [ref=e1599]:
                  - generic [ref=e1601]:
                    - img "IND vehicle registration mark" [ref=e1602]:
                      - generic [ref=e1611]: IND
                    - text: TN-90-HJ-4224
                - cell "56890987654324500000 (2 Ton)" [ref=e1612]
                - cell "Diesel" [ref=e1613]
                - cell "Dry Van" [ref=e1614]
                - cell "((•)) ACTIVE GPS" [ref=e1615]
                - cell [ref=e1616]:
                  - button [ref=e1617] [cursor=pointer]
              - row [ref=e1623]:
                - cell [ref=e1624]:
                  - generic [ref=e1626]:
                    - img "IND vehicle registration mark" [ref=e1627]:
                      - generic [ref=e1636]: IND
                    - text: NB--YE
                - cell "Tata ace (2.4 Ton)" [ref=e1637]
                - cell "Diesel" [ref=e1638]
                - cell "Dry Van" [ref=e1639]
                - cell "((•)) ACTIVE GPS" [ref=e1640]
                - cell [ref=e1641]:
                  - button [ref=e1642] [cursor=pointer]
              - row [ref=e1648]:
                - cell [ref=e1649]:
                  - generic [ref=e1651]:
                    - img "IND vehicle registration mark" [ref=e1652]:
                      - generic [ref=e1661]: IND
                    - text: TN-31
                - cell "Tata mini (2.4 Ton)" [ref=e1662]
                - cell "Diesel" [ref=e1663]
                - cell "Dry Van" [ref=e1664]
                - cell "((•)) ACTIVE GPS" [ref=e1665]
                - cell [ref=e1666]:
                  - button [ref=e1667] [cursor=pointer]
              - row [ref=e1673]:
                - cell [ref=e1674]:
                  - generic [ref=e1676]:
                    - img "IND vehicle registration mark" [ref=e1677]:
                      - generic [ref=e1686]: IND
                    - text: TN-86
                - cell "ytuyeyuielyyeeyey (20 kg)" [ref=e1687]
                - cell "Diesel" [ref=e1688]
                - cell "Dry Van" [ref=e1689]
                - cell "III OBD-II" [ref=e1690]
                - cell [ref=e1691]:
                  - button [ref=e1692] [cursor=pointer]
              - row [ref=e1698]:
                - cell [ref=e1699]:
                  - generic [ref=e1701]:
                    - img "IND vehicle registration mark" [ref=e1702]:
                      - generic [ref=e1711]: IND
                    - text: MH-04-JK-5583
                - cell "Eicher Pro 2051 (20 kg)" [ref=e1712]
                - cell "Diesel" [ref=e1713]
                - cell "Dry Van" [ref=e1714]
                - cell "III OBD-II" [ref=e1715]
                - cell [ref=e1716]:
                  - button [ref=e1717] [cursor=pointer]
              - row [ref=e1723]:
                - cell [ref=e1724]:
                  - generic [ref=e1726]:
                    - img "IND vehicle registration mark" [ref=e1727]:
                      - generic [ref=e1736]: IND
                    - text: TN-59-BM-8888
                - cell "Tata maximo (2 Ton)" [ref=e1737]
                - cell "CNG" [ref=e1738]
                - cell "Dry Van" [ref=e1739]
                - cell "((•)) ACTIVE GPS" [ref=e1740]
                - cell [ref=e1741]:
                  - button [ref=e1742] [cursor=pointer]
              - row [ref=e1748]:
                - cell [ref=e1749]:
                  - generic [ref=e1751]:
                    - img "IND vehicle registration mark" [ref=e1752]:
                      - generic [ref=e1761]: IND
                    - text: TN-34-BM-9399
                - cell "Tata maximo (2 Ton)" [ref=e1762]
                - cell "CNG" [ref=e1763]
                - cell "Dry Van" [ref=e1764]
                - cell "((•)) ACTIVE GPS" [ref=e1765]
                - cell [ref=e1766]:
                  - button [ref=e1767] [cursor=pointer]
              - row [ref=e1773]:
                - cell [ref=e1774]:
                  - generic [ref=e1776]:
                    - img "IND vehicle registration mark" [ref=e1777]:
                      - generic [ref=e1786]: IND
                    - text: TN-67-LK-8829
                - cell "Tata nitro (2 Ton)" [ref=e1787]
                - cell "Diesel" [ref=e1788]
                - cell "Dry Van" [ref=e1789]
                - cell "((•)) ACTIVE GPS" [ref=e1790]
                - cell [ref=e1791]:
                  - button [ref=e1792] [cursor=pointer]
              - row [ref=e1798]:
                - cell [ref=e1799]:
                  - generic [ref=e1801]:
                    - img "IND vehicle registration mark" [ref=e1802]:
                      - generic [ref=e1811]: IND
                    - text: MH-04-JK
                - cell "Eicher Pro 2051 (20 kg)" [ref=e1812]
                - cell "Diesel" [ref=e1813]
                - cell "Dry Van" [ref=e1814]
                - cell "III OBD-II" [ref=e1815]
                - cell [ref=e1816]:
                  - button [ref=e1817] [cursor=pointer]
              - row [ref=e1823]:
                - cell [ref=e1824]:
                  - generic [ref=e1826]:
                    - img "IND vehicle registration mark" [ref=e1827]:
                      - generic [ref=e1836]: IND
                    - text: AB--EF
                - cell "Eicher Pro 2051 (20 kg)" [ref=e1837]
                - cell "Diesel" [ref=e1838]
                - cell "Dry Van" [ref=e1839]
                - cell "III OBD-II" [ref=e1840]
                - cell [ref=e1841]:
                  - button [ref=e1842] [cursor=pointer]
              - row [ref=e1848]:
                - cell [ref=e1849]:
                  - generic [ref=e1851]:
                    - img "IND vehicle registration mark" [ref=e1852]:
                      - generic [ref=e1861]: IND
                    - text: "-34-5"
                - cell "Eicher Pro 2051 (20 kg)" [ref=e1862]
                - cell "Diesel" [ref=e1863]
                - cell "Dry Van" [ref=e1864]
                - cell "III OBD-II" [ref=e1865]
                - cell [ref=e1866]:
                  - button [ref=e1867] [cursor=pointer]
              - row [ref=e1873]:
                - cell [ref=e1874]:
                  - generic [ref=e1876]:
                    - img "IND vehicle registration mark" [ref=e1877]:
                      - generic [ref=e1886]: IND
                    - text: MH-04-JK-5560
                - cell "Eicher Pro 2051 (20 kg)" [ref=e1887]
                - cell "Diesel" [ref=e1888]
                - cell "Dry Van" [ref=e1889]
                - cell "III OBD-II" [ref=e1890]
                - cell [ref=e1891]:
                  - button [ref=e1892] [cursor=pointer]
              - row [ref=e1898]:
                - cell [ref=e1899]:
                  - generic [ref=e1901]:
                    - img "IND vehicle registration mark" [ref=e1902]:
                      - generic [ref=e1911]: IND
                    - text: MH-04-JK-554
                - cell "Eicher Pro 2051 (20 kg)" [ref=e1912]
                - cell "Diesel" [ref=e1913]
                - cell "Dry Van" [ref=e1914]
                - cell "III OBD-II" [ref=e1915]
                - cell [ref=e1916]:
                  - button [ref=e1917] [cursor=pointer]
              - row [ref=e1923]:
                - cell [ref=e1924]:
                  - generic [ref=e1926]:
                    - img "IND vehicle registration mark" [ref=e1927]:
                      - generic [ref=e1936]: IND
                    - text: MH-04-JK-5542
                - cell "Eicher Pro 2051 (20 kg)" [ref=e1937]
                - cell "Diesel" [ref=e1938]
                - cell "Dry Van" [ref=e1939]
                - cell "III OBD-II" [ref=e1940]
                - cell [ref=e1941]:
                  - button [ref=e1942] [cursor=pointer]
              - row [ref=e1948]:
                - cell [ref=e1949]:
                  - generic [ref=e1951]:
                    - img "IND vehicle registration mark" [ref=e1952]:
                      - generic [ref=e1961]: IND
                    - text: MH-04-JK-5541
                - cell "Eicher Pro 2051 (20 kg)" [ref=e1962]
                - cell "Diesel" [ref=e1963]
                - cell "Dry Van" [ref=e1964]
                - cell "III OBD-II" [ref=e1965]
                - cell [ref=e1966]:
                  - button [ref=e1967] [cursor=pointer]
              - row [ref=e1973]:
                - cell [ref=e1974]:
                  - generic [ref=e1976]:
                    - img "IND vehicle registration mark" [ref=e1977]:
                      - generic [ref=e1986]: IND
                    - text: MH-04-JK-5533
                - cell "Eicher Pro 2051 (20 kg)" [ref=e1987]
                - cell "Diesel" [ref=e1988]
                - cell "Dry Van" [ref=e1989]
                - cell "III OBD-II" [ref=e1990]
                - cell [ref=e1991]:
                  - button [ref=e1992] [cursor=pointer]
              - row [ref=e1998]:
                - cell [ref=e1999]:
                  - generic [ref=e2001]:
                    - img "IND vehicle registration mark" [ref=e2002]:
                      - generic [ref=e2011]: IND
                    - text: MH-04-JK-5532
                - cell "Eicher Pro 2051 (20 kg)" [ref=e2012]
                - cell "Diesel" [ref=e2013]
                - cell "Dry Van" [ref=e2014]
                - cell "III OBD-II" [ref=e2015]
                - cell [ref=e2016]:
                  - button [ref=e2017] [cursor=pointer]
              - row [ref=e2023]:
                - cell [ref=e2024]:
                  - generic [ref=e2026]:
                    - img "IND vehicle registration mark" [ref=e2027]:
                      - generic [ref=e2036]: IND
                    - text: MH-04-JK-5531
                - cell "Eicher Pro 2051 (20 kg)" [ref=e2037]
                - cell "Diesel" [ref=e2038]
                - cell "Dry Van" [ref=e2039]
                - cell "III OBD-II" [ref=e2040]
                - cell [ref=e2041]:
                  - button [ref=e2042] [cursor=pointer]
              - row [ref=e2048]:
                - cell [ref=e2049]:
                  - generic [ref=e2051]:
                    - img "IND vehicle registration mark" [ref=e2052]:
                      - generic [ref=e2061]: IND
                    - text: MH-04-JK-5525
                - cell "Eicher Pro 2051 (20 kg)" [ref=e2062]
                - cell "Diesel" [ref=e2063]
                - cell "Tanker" [ref=e2064]
                - cell "III OBD-II" [ref=e2065]
                - cell [ref=e2066]:
                  - button [ref=e2067] [cursor=pointer]
              - row [ref=e2073]:
                - cell [ref=e2074]:
                  - generic [ref=e2076]:
                    - img "IND vehicle registration mark" [ref=e2077]:
                      - generic [ref=e2086]: IND
                    - text: MH-04-JK-552
                - cell "Eicher Pro 2051 (20 kg)" [ref=e2087]
                - cell "Diesel" [ref=e2088]
                - cell "Flatbed" [ref=e2089]
                - cell "III OBD-II" [ref=e2090]
                - cell [ref=e2091]:
                  - button [ref=e2092] [cursor=pointer]
              - row [ref=e2098]:
                - cell [ref=e2099]:
                  - generic [ref=e2101]:
                    - img "IND vehicle registration mark" [ref=e2102]:
                      - generic [ref=e2111]: IND
                    - text: MH-04-JK-5523
                - cell "Eicher Pro 2051 (20 kg)" [ref=e2112]
                - cell "Diesel" [ref=e2113]
                - cell "Open Body" [ref=e2114]
                - cell "III OBD-II" [ref=e2115]
                - cell [ref=e2116]:
                  - button [ref=e2117] [cursor=pointer]
              - row [ref=e2123]:
                - cell [ref=e2124]:
                  - generic [ref=e2126]:
                    - img "IND vehicle registration mark" [ref=e2127]:
                      - generic [ref=e2136]: IND
                    - text: TN-71-NG-9340
                - cell "Tata classic (3.5 Ton)" [ref=e2137]
                - cell "EV" [ref=e2138]
                - cell "Tanker" [ref=e2139]
                - cell "((•)) ACTIVE GPS" [ref=e2140]
                - cell [ref=e2141]:
                  - button [ref=e2142] [cursor=pointer]
              - row [ref=e2148]:
                - cell [ref=e2149]:
                  - generic [ref=e2151]:
                    - img "IND vehicle registration mark" [ref=e2152]:
                      - generic [ref=e2161]: IND
                    - text: TN-67-GH-3032
                - cell "Eicher (3 Ton)" [ref=e2162]
                - cell "CNG" [ref=e2163]
                - cell "Refrigerated" [ref=e2164]
                - cell "((•)) ACTIVE GPS" [ref=e2165]
                - cell [ref=e2166]:
                  - button [ref=e2167] [cursor=pointer]
              - row [ref=e2173]:
                - cell [ref=e2174]:
                  - generic [ref=e2176]:
                    - img "IND vehicle registration mark" [ref=e2177]:
                      - generic [ref=e2186]: IND
                    - text: TN-55-JB-0302
                - cell "Tata Heavy (2.9 Ton)" [ref=e2187]
                - cell "Diesel" [ref=e2188]
                - cell "Dry Van" [ref=e2189]
                - cell "III OBD-II" [ref=e2190]
                - cell [ref=e2191]:
                  - button [ref=e2192] [cursor=pointer]
              - row [ref=e2198]:
                - cell [ref=e2199]:
                  - generic [ref=e2201]:
                    - img "IND vehicle registration mark" [ref=e2202]:
                      - generic [ref=e2211]: IND
                    - text: TN-51-AD-9931
                - cell "Eicher pro (1.8 Ton)" [ref=e2212]
                - cell "CNG" [ref=e2213]
                - cell "Refrigerated" [ref=e2214]
                - cell "((•)) ACTIVE GPS" [ref=e2215]
                - cell [ref=e2216]:
                  - button [ref=e2217] [cursor=pointer]
              - row [ref=e2223]:
                - cell [ref=e2224]:
                  - generic [ref=e2226]:
                    - img "IND vehicle registration mark" [ref=e2227]:
                      - generic [ref=e2236]: IND
                    - text: TN-98-DF-2929
                - cell "Tata Gold (2 Ton)" [ref=e2237]
                - cell "Diesel" [ref=e2238]
                - cell "Tanker" [ref=e2239]
                - cell "III OBD-II" [ref=e2240]
                - cell [ref=e2241]:
                  - button [ref=e2242] [cursor=pointer]
              - row [ref=e2248]:
                - cell [ref=e2249]:
                  - generic [ref=e2251]:
                    - img "IND vehicle registration mark" [ref=e2252]:
                      - generic [ref=e2261]: IND
                    - text: TN-07-BG-8920
                - cell "Toyoto hilux (1.3 Ton)" [ref=e2262]
                - cell "CNG" [ref=e2263]
                - cell "Dry Van" [ref=e2264]
                - cell "((•)) ACTIVE GPS" [ref=e2265]
                - cell [ref=e2266]:
                  - button [ref=e2267] [cursor=pointer]
              - row [ref=e2273]:
                - cell [ref=e2274]:
                  - generic [ref=e2276]:
                    - img "IND vehicle registration mark" [ref=e2277]:
                      - generic [ref=e2286]: IND
                    - text: TN-06-PL-8942
                - cell "Mahindra XL (2 Ton)" [ref=e2287]
                - cell "EV" [ref=e2288]
                - cell "Tanker" [ref=e2289]
                - cell "III OBD-II" [ref=e2290]
                - cell [ref=e2291]:
                  - button [ref=e2292] [cursor=pointer]
              - row [ref=e2298]:
                - cell [ref=e2299]:
                  - generic [ref=e2301]:
                    - img "IND vehicle registration mark" [ref=e2302]:
                      - generic [ref=e2311]: IND
                    - text: TN-94-TG-3290
                - cell "Tata ace (1 Ton)" [ref=e2312]
                - cell "CNG" [ref=e2313]
                - cell "Refrigerated" [ref=e2314]
                - cell "III OBD-II" [ref=e2315]
                - cell [ref=e2316]:
                  - button [ref=e2317] [cursor=pointer]
          - generic [ref=e2323]:
            - paragraph [ref=e2324]: Need to update batch rosters? Supports CSV. XLSX or telemtrics exports.
            - button "Download fleet template.csv" [ref=e2325] [cursor=pointer]
          - generic [ref=e2330]:
            - paragraph [ref=e2335]: Default Dispatch Constraints
            - generic [ref=e2336]:
              - generic [ref=e2337]:
                - text: Max stops per route
                - textbox "Max stops per route Recommended limit for Mumbai traffic" [ref=e2340]: "9"
                - text: Recommended limit for Mumbai traffic
              - generic [ref=e2341]:
                - text: Default start origin
                - textbox "Default start origin Main mornign dispatch yard" [ref=e2344]: Kanchipuran
                - text: Main mornign dispatch yard
              - generic [ref=e2345]:
                - text: Service duration buffer
                - textbox "Service duration buffer Unloading & signature SLA buffer" [ref=e2348]: "500"
                - text: Unloading & signature SLA buffer
          - generic [ref=e2349]:
            - generic [ref=e2355]:
              - generic [ref=e2356]: Auto-sync telematics profiles
              - paragraph [ref=e2357]: Fleet protocals will sync live Odometer & GPS coordinates into dispatch tables.
            - checkbox [checked] [ref=e2358]
          - generic [ref=e2359]:
            - button "Back" [ref=e2360] [cursor=pointer]
            - generic [ref=e2364]: Step 2 of 4
            - button "Continue to Users & Roles" [ref=e2365] [cursor=pointer]
  - generic [ref=e2369]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e2370] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e2371] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  1   | const { expect } = require('@playwright/test');
  2   | 
  3   | class FleetPage {
  4   |   constructor(page) {
  5   |     this.page = page;
  6   | 
  7   |     // hub page
  8   |     this.hubTitle = page.getByText('Select operational hub');
  9   |     this.bhiwandiHub = page.getByText('Bhiwandi central hub').first();
  10  |     this.pallavaramHub = page.getByText('Pallavaram', { exact: true });
  11  |     this.launchButton = page.getByRole('button', { name: /Launch Operations Dashboard/ });
  12  | 
  13  |     this.retryHubs = page.getByRole('button', { name: 'Retry loading hubs' });
  14  | 
  15  |     // onboarding
  16  |     this.onboardingMenu = page.getByText(/^Onbo(a)?rding$/);
  17  |     this.orgName = this.box('Organization name');
  18  |     this.continueButton = page.getByRole('button', { name: /^Continue/ });
  19  |     this.usersButton = page.getByRole('button', { name: /Continue to Users/ });
  20  |     this.smsCheckbox = page.getByRole('checkbox').last();
  21  |     this.rolesButton = page.getByRole('button', { name: /Continue to roles/ });
  22  |     this.confirmButton = page.getByRole('button', { name: /Confirm Roles/ });
  23  |     this.completeTitle = page.getByText('Organization Onboarding Complete');
  24  |     this.dashboardButton = page.getByRole('button', { name: /Enter Operations Dashboard/ });
  25  | 
  26  |     // fleet page
  27  |     this.fleetMenu = page.getByText('Fleet Management', { exact: true }).first();
  28  |     this.addButton = page.getByRole('button', { name: /Add vehicle/ });
  29  |     this.filterBox = page.getByPlaceholder(/Filter vehicle/);
  30  | 
  31  |     // add vehicle popup
  32  |     this.popupTitle = page.getByText('Add new fleet vehicle');
  33  |     this.regNumber = this.box(/registration number/i);
  34  |     this.model = this.box(/make & model/i);
  35  |     this.diesel = page.getByRole('button', { name: 'Diesel' });
  36  |     this.payload = this.box(/payload capacity/i);
  37  |     this.volume = this.box(/volumetric capacity/i);
  38  |     this.bodyType = this.box(/body type/i, 'select');
  39  |     this.obdUnit = this.box(/OBD-II telematics unit/i);
  40  |     this.homeTerminal = this.box(/home terminal node/i, 'select');
  41  |     this.registerButton = page.getByRole('button', { name: /Register/ });
  42  |     this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
  43  |   }
  44  | 
  45  |   // the box that comes after a label
  46  |   box(label, tag = 'input') {
  47  |     return this.page.getByText(label).first().locator(`xpath=following::${tag}[1]`);
  48  |   }
  49  | 
  50  |   // wait patiently until the hubs are loaded
  51  |   async waitForHubs() {
  52  |     for (let i = 0; i < 3; i++) {
  53  |       try {
  54  |         await this.bhiwandiHub.waitFor({ timeout: 30000 });
  55  |         return;
  56  |       } catch (error) {
  57  |         if (await this.retryHubs.isVisible()) await this.retryHubs.click();
  58  |       }
  59  |     }
  60  |     await expect(this.bhiwandiHub).toHaveText('Bhiwandi central hub');
  61  |   }
  62  | 
  63  |   // wait for the page to load, then scroll down slowly until the button is seen
  64  |   async scrollDown(button) {
  65  |     await button.waitFor({ timeout: 30000 });
  66  |     await this.page.waitForTimeout(3000); // let long lists load
  67  |     await this.page.mouse.move(20, 300); // left side, so the map does not zoom
  68  |     const height = this.page.viewportSize()?.height ?? 720;
  69  | 
  70  |     for (let i = 0; i < 60; i++) {
  71  |       const box = await button.boundingBox();
  72  |       if (box && box.y >= 0 && box.y + box.height <= height) break;
  73  |       await this.page.mouse.wheel(0, 400);
  74  |       await this.page.waitForTimeout(300);
  75  |     }
  76  |     await button.scrollIntoViewIfNeeded();
  77  |   }
  78  | 
  79  |   async scrollAndClick(button) {
  80  |     await this.scrollDown(button);
  81  |     await button.click();
  82  |   }
  83  | 
  84  |   async selectHub() {
  85  |     await this.bhiwandiHub.click(); // selects the radio button
  86  |     await this.scrollAndClick(this.launchButton);
  87  |   }
  88  | 
  89  |   async openFleet() {
> 90  |     await this.fleetMenu.click();
      |                          ^ TimeoutError: locator.click: Timeout 30000ms exceeded.
  91  |     await this.addButton.waitFor();
  92  |   }
  93  | 
  94  |   async fillVehicle(data) {
  95  |     await this.addButton.click();
  96  |     await this.regNumber.fill(data.reg);
  97  |     await this.model.fill(data.model);
  98  |     await this.diesel.click();
  99  |     await this.payload.fill(data.payload);
  100 |     await this.volume.fill(data.volume);
  101 |     await this.bodyType.selectOption({ label: 'Dry Van' });
  102 |     await this.obdUnit.fill(data.obd);
  103 |   }
  104 | 
  105 |   async register() {
  106 |     // force: a disabled button should not stop the test
  107 |     await this.registerButton.click({ force: true });
  108 |   }
  109 | }
  110 | 
  111 | module.exports = { FleetPage };
```