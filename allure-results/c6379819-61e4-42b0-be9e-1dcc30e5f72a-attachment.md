# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> Fleet Management full flow
- Location: tests\fleet.spec.js:35:1

# Error details

```
Error: locator.fill: value: expected string, got object
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - region "Notifications Alt+T"
  - banner [ref=e4]:
    - generic [ref=e5]:
      - heading "RouteIQ" [level=2] [ref=e14]
      - paragraph [ref=e20] [cursor=pointer]: Bhiwandi central hub
    - textbox "Search Vehicles, drivers, orders..." [ref=e30]
    - generic [ref=e31]:
      - generic [ref=e32]:
        - generic [ref=e33] [cursor=pointer]: Live GPS
        - button [ref=e40] [cursor=pointer]
      - generic [ref=e46] [cursor=pointer]:
        - generic [ref=e47]: T
        - generic [ref=e48]:
          - paragraph [ref=e49]: TestingTeam
          - paragraph [ref=e50]: ORG_ADMIN
  - generic [ref=e55]:
    - complementary [ref=e56]:
      - generic [ref=e57]:
        - navigation [ref=e58]:
          - generic [ref=e59]:
            - paragraph [ref=e60]: Operations
            - link "Operations Dashboard" [ref=e61] [cursor=pointer]:
              - /url: /app/dashboard
            - link "Order & Staging" [ref=e69] [cursor=pointer]:
              - /url: /app/orders
            - link "Route Optimization" [ref=e76] [cursor=pointer]:
              - /url: /app/optimization
            - link "Dispatch Board" [ref=e81] [cursor=pointer]:
              - /url: /app/dispatch
            - link "Live Fleet Tracking" [ref=e85] [cursor=pointer]:
              - /url: /app/tracking
          - generic [ref=e94]:
            - paragraph [ref=e95]: Decision support
            - link "Exceptions & Recovery" [ref=e96] [cursor=pointer]:
              - /url: /app/exceptions
            - link "SLA Monitoring" [ref=e101] [cursor=pointer]:
              - /url: /app/sla
            - link "Demand Forecast" [ref=e106] [cursor=pointer]:
              - /url: /app/forecast
          - generic [ref=e112]:
            - paragraph [ref=e113]: Assets
            - link "Fleet Management" [ref=e114] [cursor=pointer]:
              - /url: ""
            - link "Customer & Geofences" [ref=e122] [cursor=pointer]:
              - /url: /app/customers
            - link "Driver Management" [ref=e130] [cursor=pointer]:
              - /url: /app/drivermgmt
          - generic [ref=e135]:
            - paragraph [ref=e136]: Governance
            - link "Analytics & Pilot Report" [ref=e137] [cursor=pointer]:
              - /url: /app/analytics
            - link "Audit & Compliance Log" [ref=e142] [cursor=pointer]:
              - /url: /app/audit
            - link "Integrations & Webhooks" [ref=e148] [cursor=pointer]:
              - /url: /app/integrations
            - link "Alert rules & Routing" [ref=e154] [cursor=pointer]:
              - /url: /app/alerts
            - link "Billing & Enterprise Plan" [ref=e158] [cursor=pointer]:
              - /url: /app/billing
        - link "Onbording" [ref=e163] [cursor=pointer]:
          - /url: /auth/onboarding
      - button [ref=e171] [cursor=pointer]
    - main [ref=e176]:
      - generic [ref=e178]:
        - generic [ref=e179]:
          - generic [ref=e180]:
            - heading "Fleet" [level=1] [ref=e181]
            - generic [ref=e182]: 89 vehicles · 89 active
            - generic [ref=e183]: SYNCED
          - generic [ref=e184]:
            - button "Export CSV" [ref=e185] [cursor=pointer]
            - button "Add vehicle" [ref=e190] [cursor=pointer]
        - generic [ref=e195]:
          - button "All 89" [active] [ref=e196]
          - button "Available 89" [ref=e197] [cursor=pointer]
          - button "Assigned 0" [ref=e198] [cursor=pointer]
          - button "On route 0" [ref=e199] [cursor=pointer]
          - button "Delayed 0" [ref=e200] [cursor=pointer]
          - button "Maintenance 0" [ref=e201] [cursor=pointer]
          - button "Offline 0" [ref=e202] [cursor=pointer]
        - generic [ref=e203]:
          - generic [ref=e204]:
            - paragraph [ref=e205]: "Zone :"
            - combobox [ref=e206]:
              - option "All Hub Zones" [selected]
              - option "Thane West"
              - option "Navi Mumbai"
              - option "New Delhi"
              - option "Kolkata"
              - option "Bengaluru"
              - option "Hyderabad"
              - option "Pune"
              - option "Bhiwandi Hub"
              - option "Bhiwandi central hub"
          - generic [ref=e207]:
            - paragraph [ref=e208]: "Powertrain :"
            - combobox [ref=e209]:
              - option "All Powertrains" [selected]
              - option "Diesel"
              - option "CNG"
              - option "EV"
          - textbox "Filter vehicle reg, model, or driver..." [ref=e214]
        - region "Fleet vehicles table" [ref=e215]:
          - table [ref=e217]:
            - rowgroup [ref=e218]:
              - row [ref=e219]:
                - columnheader [ref=e220]
                - columnheader "REGISTRATION & DRIVER" [ref=e221]
                - columnheader "VEHICLE TYPE" [ref=e222]
                - columnheader "CAPACITY (KG)" [ref=e223]
                - columnheader "POWERTRAIN" [ref=e224]
                - columnheader "ASSIGNED ZONE" [ref=e225]
                - columnheader "STATUS" [ref=e226]
                - columnheader "LAST UPDATE" [ref=e227]
                - columnheader "ACTIONS" [ref=e228]
            - rowgroup [ref=e229]:
              - row [ref=e230]:
                - cell [ref=e231]:
                  - checkbox "Select TN-10-KP-9930" [ref=e232] [cursor=pointer]
                - cell [ref=e233]:
                  - generic [ref=e234] [cursor=pointer]:
                    - generic [ref=e236]:
                      - img "IND vehicle registration mark" [ref=e237]:
                        - generic [ref=e246]: IND
                      - text: TN-10-KP-9930
                    - paragraph [ref=e247]: Unassigned
                - cell [ref=e248]:
                  - generic [ref=e249] [cursor=pointer]:
                    - paragraph [ref=e250]: Tata Gold
                    - paragraph [ref=e251]: Dry Van
                - cell [ref=e252]:
                  - generic [ref=e253] [cursor=pointer]:
                    - paragraph [ref=e254]: 0 / 3,500 kg
                    - paragraph [ref=e256]: 0% loaded
                - cell [ref=e257]:
                  - generic [ref=e258] [cursor=pointer]:
                    - paragraph [ref=e259]: Diesel
                    - paragraph [ref=e260]: 100%
                - cell "Bhiwandi central hub" [ref=e261]
                - cell "Available" [ref=e263]
                - cell "17m ago" [ref=e266]
                - cell [ref=e268]:
                  - generic [ref=e269]:
                    - button "Edit TN-10-KP-9930" [ref=e270] [cursor=pointer]
                    - button "Delete TN-10-KP-9930" [ref=e274] [cursor=pointer]
              - row [ref=e278]:
                - cell [ref=e279]:
                  - checkbox "Select TN-98-OD-0835" [ref=e280] [cursor=pointer]
                - cell [ref=e281]:
                  - generic [ref=e282] [cursor=pointer]:
                    - generic [ref=e284]:
                      - img "IND vehicle registration mark" [ref=e285]:
                        - generic [ref=e294]: IND
                      - text: TN-98-OD-0835
                    - paragraph [ref=e295]: Unassigned
                - cell [ref=e296]:
                  - generic [ref=e297] [cursor=pointer]:
                    - paragraph [ref=e298]: A
                    - paragraph [ref=e299]: Refrigerated
                - cell [ref=e300]:
                  - generic [ref=e301] [cursor=pointer]:
                    - paragraph [ref=e302]: 0 / 3,600 kg
                    - paragraph [ref=e304]: 0% loaded
                - cell [ref=e305]:
                  - generic [ref=e306] [cursor=pointer]:
                    - paragraph [ref=e307]: Diesel
                    - paragraph [ref=e308]: 100%
                - cell "Bhiwandi central hub" [ref=e309]
                - cell "Available" [ref=e311]
                - cell "50m ago" [ref=e314]
                - cell [ref=e316]:
                  - generic [ref=e317]:
                    - button "Edit TN-98-OD-0835" [ref=e318] [cursor=pointer]
                    - button "Delete TN-98-OD-0835" [ref=e322] [cursor=pointer]
              - row [ref=e326]:
                - cell [ref=e327]:
                  - checkbox "Select TN-09-BY-2868" [ref=e328] [cursor=pointer]
                - cell [ref=e329]:
                  - generic [ref=e330] [cursor=pointer]:
                    - generic [ref=e332]:
                      - img "IND vehicle registration mark" [ref=e333]:
                        - generic [ref=e342]: IND
                      - text: TN-09-BY-2868
                    - paragraph [ref=e343]: Unassigned
                - cell [ref=e344]:
                  - generic [ref=e345] [cursor=pointer]:
                    - paragraph [ref=e346]: qywreqte553562@@@
                    - paragraph [ref=e347]: Refrigerated
                - cell [ref=e348]:
                  - generic [ref=e349] [cursor=pointer]:
                    - paragraph [ref=e350]: 0 / 3,600 kg
                    - paragraph [ref=e352]: 0% loaded
                - cell [ref=e353]:
                  - generic [ref=e354] [cursor=pointer]:
                    - paragraph [ref=e355]: Diesel
                    - paragraph [ref=e356]: 100%
                - cell "Bhiwandi central hub" [ref=e357]
                - cell "Available" [ref=e359]
                - cell "51m ago" [ref=e362]
                - cell [ref=e364]:
                  - generic [ref=e365]:
                    - button "Edit TN-09-BY-2868" [ref=e366] [cursor=pointer]
                    - button "Delete TN-09-BY-2868" [ref=e370] [cursor=pointer]
              - row [ref=e374]:
                - cell [ref=e375]:
                  - checkbox "Select TN-26-TR-1304" [ref=e376] [cursor=pointer]
                - cell [ref=e377]:
                  - generic [ref=e378] [cursor=pointer]:
                    - generic [ref=e380]:
                      - img "IND vehicle registration mark" [ref=e381]:
                        - generic [ref=e390]: IND
                      - text: TN-26-TR-1304
                    - paragraph [ref=e391]: Unassigned
                - cell [ref=e392]:
                  - generic [ref=e393] [cursor=pointer]:
                    - paragraph [ref=e394]: "11232221221"
                    - paragraph [ref=e395]: Refrigerated
                - cell [ref=e396]:
                  - generic [ref=e397] [cursor=pointer]:
                    - paragraph [ref=e398]: 0 / 3,600 kg
                    - paragraph [ref=e400]: 0% loaded
                - cell [ref=e401]:
                  - generic [ref=e402] [cursor=pointer]:
                    - paragraph [ref=e403]: Diesel
                    - paragraph [ref=e404]: 100%
                - cell "Bhiwandi central hub" [ref=e405]
                - cell "Available" [ref=e407]
                - cell "52m ago" [ref=e410]
                - cell [ref=e412]:
                  - generic [ref=e413]:
                    - button "Edit TN-26-TR-1304" [ref=e414] [cursor=pointer]
                    - button "Delete TN-26-TR-1304" [ref=e418] [cursor=pointer]
              - row [ref=e422]:
                - cell [ref=e423]:
                  - checkbox "Select TN-77-BE-2707" [ref=e424] [cursor=pointer]
                - cell [ref=e425]:
                  - generic [ref=e426] [cursor=pointer]:
                    - generic [ref=e428]:
                      - img "IND vehicle registration mark" [ref=e429]:
                        - generic [ref=e438]: IND
                      - text: TN-77-BE-2707
                    - paragraph [ref=e439]: Unassigned
                - cell [ref=e440]:
                  - generic [ref=e441] [cursor=pointer]:
                    - paragraph [ref=e442]: "@&@"
                    - paragraph [ref=e443]: Refrigerated
                - cell [ref=e444]:
                  - generic [ref=e445] [cursor=pointer]:
                    - paragraph [ref=e446]: 0 / 3,600 kg
                    - paragraph [ref=e448]: 0% loaded
                - cell [ref=e449]:
                  - generic [ref=e450] [cursor=pointer]:
                    - paragraph [ref=e451]: Diesel
                    - paragraph [ref=e452]: 100%
                - cell "Bhiwandi central hub" [ref=e453]
                - cell "Available" [ref=e455]
                - cell "52m ago" [ref=e458]
                - cell [ref=e460]:
                  - generic [ref=e461]:
                    - button "Edit TN-77-BE-2707" [ref=e462] [cursor=pointer]
                    - button "Delete TN-77-BE-2707" [ref=e466] [cursor=pointer]
              - row [ref=e470]:
                - cell [ref=e471]:
                  - checkbox "Select TN-82-YT-7677" [ref=e472] [cursor=pointer]
                - cell [ref=e473]:
                  - generic [ref=e474] [cursor=pointer]:
                    - generic [ref=e476]:
                      - img "IND vehicle registration mark" [ref=e477]:
                        - generic [ref=e486]: IND
                      - text: TN-82-YT-7677
                    - paragraph [ref=e487]: Unassigned
                - cell [ref=e488]:
                  - generic [ref=e489] [cursor=pointer]:
                    - paragraph [ref=e490]: A
                    - paragraph [ref=e491]: Dry Van
                - cell [ref=e492]:
                  - generic [ref=e493] [cursor=pointer]:
                    - paragraph [ref=e494]: 0 / 2,600 kg
                    - paragraph [ref=e496]: 0% loaded
                - cell [ref=e497]:
                  - generic [ref=e498] [cursor=pointer]:
                    - paragraph [ref=e499]: Diesel
                    - paragraph [ref=e500]: 100%
                - cell "Bhiwandi central hub" [ref=e501]
                - cell "Available" [ref=e503]
                - cell "54m ago" [ref=e506]
                - cell [ref=e508]:
                  - generic [ref=e509]:
                    - button "Edit TN-82-YT-7677" [ref=e510] [cursor=pointer]
                    - button "Delete TN-82-YT-7677" [ref=e514] [cursor=pointer]
              - row [ref=e518]:
                - cell [ref=e519]:
                  - checkbox "Select TN-04-LJ-9020" [ref=e520] [cursor=pointer]
                - cell [ref=e521]:
                  - generic [ref=e522] [cursor=pointer]:
                    - generic [ref=e524]:
                      - img "IND vehicle registration mark" [ref=e525]:
                        - generic [ref=e534]: IND
                      - text: TN-04-LJ-9020
                    - paragraph [ref=e535]: Unassigned
                - cell [ref=e536]:
                  - generic [ref=e537] [cursor=pointer]:
                    - paragraph [ref=e538]: qywreqte553562@##@
                    - paragraph [ref=e539]: Dry Van
                - cell [ref=e540]:
                  - generic [ref=e541] [cursor=pointer]:
                    - paragraph [ref=e542]: 0 / 3,600 kg
                    - paragraph [ref=e544]: 0% loaded
                - cell [ref=e545]:
                  - generic [ref=e546] [cursor=pointer]:
                    - paragraph [ref=e547]: Diesel
                    - paragraph [ref=e548]: 100%
                - cell "Bhiwandi central hub" [ref=e549]
                - cell "Available" [ref=e551]
                - cell "55m ago" [ref=e554]
                - cell [ref=e556]:
                  - generic [ref=e557]:
                    - button "Edit TN-04-LJ-9020" [ref=e558] [cursor=pointer]
                    - button "Delete TN-04-LJ-9020" [ref=e562] [cursor=pointer]
              - row [ref=e566]:
                - cell [ref=e567]:
                  - checkbox "Select TN-09-NH-8292" [ref=e568] [cursor=pointer]
                - cell [ref=e569]:
                  - generic [ref=e570] [cursor=pointer]:
                    - generic [ref=e572]:
                      - img "IND vehicle registration mark" [ref=e573]:
                        - generic [ref=e582]: IND
                      - text: TN-09-NH-8292
                    - paragraph [ref=e583]: Unassigned
                - cell [ref=e584]:
                  - generic [ref=e585] [cursor=pointer]:
                    - paragraph [ref=e586]: "11232221221"
                    - paragraph [ref=e587]: Dry Van
                - cell [ref=e588]:
                  - generic [ref=e589] [cursor=pointer]:
                    - paragraph [ref=e590]: 0 / 3,500 kg
                    - paragraph [ref=e592]: 0% loaded
                - cell [ref=e593]:
                  - generic [ref=e594] [cursor=pointer]:
                    - paragraph [ref=e595]: Diesel
                    - paragraph [ref=e596]: 100%
                - cell "Bhiwandi central hub" [ref=e597]
                - cell "Available" [ref=e599]
                - cell "57m ago" [ref=e602]
                - cell [ref=e604]:
                  - generic [ref=e605]:
                    - button "Edit TN-09-NH-8292" [ref=e606] [cursor=pointer]
                    - button "Delete TN-09-NH-8292" [ref=e610] [cursor=pointer]
              - row [ref=e614]:
                - cell [ref=e615]:
                  - checkbox "Select TN-90-LK-0010" [ref=e616] [cursor=pointer]
                - cell [ref=e617]:
                  - generic [ref=e618] [cursor=pointer]:
                    - generic [ref=e620]:
                      - img "IND vehicle registration mark" [ref=e621]:
                        - generic [ref=e630]: IND
                      - text: TN-90-LK-0010
                    - paragraph [ref=e631]: Unassigned
                - cell [ref=e632]:
                  - generic [ref=e633] [cursor=pointer]:
                    - paragraph [ref=e634]: "@#$@"
                    - paragraph [ref=e635]: Dry Van
                - cell [ref=e636]:
                  - generic [ref=e637] [cursor=pointer]:
                    - paragraph [ref=e638]: 0 / 3,500 kg
                    - paragraph [ref=e640]: 0% loaded
                - cell [ref=e641]:
                  - generic [ref=e642] [cursor=pointer]:
                    - paragraph [ref=e643]: CNG
                    - paragraph [ref=e644]: 100%
                - cell "Bhiwandi central hub" [ref=e645]
                - cell "Available" [ref=e647]
                - cell "1h ago" [ref=e650]
                - cell [ref=e652]:
                  - generic [ref=e653]:
                    - button "Edit TN-90-LK-0010" [ref=e654] [cursor=pointer]
                    - button "Delete TN-90-LK-0010" [ref=e658] [cursor=pointer]
              - row [ref=e662]:
                - cell [ref=e663]:
                  - checkbox "Select HK-00-0099" [ref=e664] [cursor=pointer]
                - cell [ref=e665]:
                  - generic [ref=e666] [cursor=pointer]:
                    - generic [ref=e668]:
                      - img "IND vehicle registration mark" [ref=e669]:
                        - generic [ref=e678]: IND
                      - text: HK-00-0099
                    - paragraph [ref=e679]: Unassigned
                - cell [ref=e680]:
                  - generic [ref=e681] [cursor=pointer]:
                    - paragraph [ref=e682]: Tata Sumo
                    - paragraph [ref=e683]: Refrigerated
                - cell [ref=e684]:
                  - generic [ref=e685] [cursor=pointer]:
                    - paragraph [ref=e686]: 0 / 2,900 kg
                    - paragraph [ref=e688]: 0% loaded
                - cell [ref=e689]:
                  - generic [ref=e690] [cursor=pointer]:
                    - paragraph [ref=e691]: Diesel
                    - paragraph [ref=e692]: 100%
                - cell "Bhiwandi central hub" [ref=e693]
                - cell "Available" [ref=e695]
                - cell "1h ago" [ref=e698]
                - cell [ref=e700]:
                  - generic [ref=e701]:
                    - button "Edit HK-00-0099" [ref=e702] [cursor=pointer]
                    - button "Delete HK-00-0099" [ref=e706] [cursor=pointer]
              - row [ref=e710]:
                - cell [ref=e711]:
                  - checkbox "Select HK-00-0000" [ref=e712] [cursor=pointer]
                - cell [ref=e713]:
                  - generic [ref=e714] [cursor=pointer]:
                    - generic [ref=e716]:
                      - img "IND vehicle registration mark" [ref=e717]:
                        - generic [ref=e726]: IND
                      - text: HK-00-0000
                    - paragraph [ref=e727]: Unassigned
                - cell [ref=e728]:
                  - generic [ref=e729] [cursor=pointer]:
                    - paragraph [ref=e730]: Tata Sumo
                    - paragraph [ref=e731]: Refrigerated
                - cell [ref=e732]:
                  - generic [ref=e733] [cursor=pointer]:
                    - paragraph [ref=e734]: 0 / 2,900 kg
                    - paragraph [ref=e736]: 0% loaded
                - cell [ref=e737]:
                  - generic [ref=e738] [cursor=pointer]:
                    - paragraph [ref=e739]: Diesel
                    - paragraph [ref=e740]: 100%
                - cell "Bhiwandi central hub" [ref=e741]
                - cell "Available" [ref=e743]
                - cell "1h ago" [ref=e746]
                - cell [ref=e748]:
                  - generic [ref=e749]:
                    - button "Edit HK-00-0000" [ref=e750] [cursor=pointer]
                    - button "Delete HK-00-0000" [ref=e754] [cursor=pointer]
              - row [ref=e758]:
                - cell [ref=e759]:
                  - checkbox "Select TN-77" [ref=e760] [cursor=pointer]
                - cell [ref=e761]:
                  - generic [ref=e762] [cursor=pointer]:
                    - generic [ref=e764]:
                      - img "IND vehicle registration mark" [ref=e765]:
                        - generic [ref=e774]: IND
                      - text: TN-77
                    - paragraph [ref=e775]: Unassigned
                - cell [ref=e776]:
                  - generic [ref=e777] [cursor=pointer]:
                    - paragraph [ref=e778]: Tata Sumo
                    - paragraph [ref=e779]: Refrigerated
                - cell [ref=e780]:
                  - generic [ref=e781] [cursor=pointer]:
                    - paragraph [ref=e782]: 0 / 2,900 kg
                    - paragraph [ref=e784]: 0% loaded
                - cell [ref=e785]:
                  - generic [ref=e786] [cursor=pointer]:
                    - paragraph [ref=e787]: Diesel
                    - paragraph [ref=e788]: 100%
                - cell "Bhiwandi central hub" [ref=e789]
                - cell "Available" [ref=e791]
                - cell "1h ago" [ref=e794]
                - cell [ref=e796]:
                  - generic [ref=e797]:
                    - button "Edit TN-77" [ref=e798] [cursor=pointer]
                    - button "Delete TN-77" [ref=e802] [cursor=pointer]
              - row [ref=e806]:
                - cell [ref=e807]:
                  - checkbox "Select TN-09-MK" [ref=e808] [cursor=pointer]
                - cell [ref=e809]:
                  - generic [ref=e810] [cursor=pointer]:
                    - generic [ref=e812]:
                      - img "IND vehicle registration mark" [ref=e813]:
                        - generic [ref=e822]: IND
                      - text: TN-09-MK
                    - paragraph [ref=e823]: Unassigned
                - cell [ref=e824]:
                  - generic [ref=e825] [cursor=pointer]:
                    - paragraph [ref=e826]: Tata Sumo
                    - paragraph [ref=e827]: Refrigerated
                - cell [ref=e828]:
                  - generic [ref=e829] [cursor=pointer]:
                    - paragraph [ref=e830]: 0 / 2,900 kg
                    - paragraph [ref=e832]: 0% loaded
                - cell [ref=e833]:
                  - generic [ref=e834] [cursor=pointer]:
                    - paragraph [ref=e835]: Diesel
                    - paragraph [ref=e836]: 100%
                - cell "Bhiwandi central hub" [ref=e837]
                - cell "Available" [ref=e839]
                - cell "1h ago" [ref=e842]
                - cell [ref=e844]:
                  - generic [ref=e845]:
                    - button "Edit TN-09-MK" [ref=e846] [cursor=pointer]
                    - button "Delete TN-09-MK" [ref=e850] [cursor=pointer]
              - row [ref=e854]:
                - cell [ref=e855]:
                  - checkbox "Select GH-00-0000" [ref=e856] [cursor=pointer]
                - cell [ref=e857]:
                  - generic [ref=e858] [cursor=pointer]:
                    - generic [ref=e860]:
                      - img "IND vehicle registration mark" [ref=e861]:
                        - generic [ref=e870]: IND
                      - text: GH-00-0000
                    - paragraph [ref=e871]: Unassigned
                - cell [ref=e872]:
                  - generic [ref=e873] [cursor=pointer]:
                    - paragraph [ref=e874]: ACE
                    - paragraph [ref=e875]: Dry Van
                - cell [ref=e876]:
                  - generic [ref=e877] [cursor=pointer]:
                    - paragraph [ref=e878]: 0 / 35,000 kg
                    - paragraph [ref=e880]: 0% loaded
                - cell [ref=e881]:
                  - generic [ref=e882] [cursor=pointer]:
                    - paragraph [ref=e883]: Diesel
                    - paragraph [ref=e884]: 100%
                - cell "Bhiwandi central hub" [ref=e885]
                - cell "Available" [ref=e887]
                - cell "2h ago" [ref=e890]
                - cell [ref=e892]:
                  - generic [ref=e893]:
                    - button "Edit GH-00-0000" [ref=e894] [cursor=pointer]
                    - button "Delete GH-00-0000" [ref=e898] [cursor=pointer]
              - row [ref=e902]:
                - cell [ref=e903]:
                  - checkbox "Select TN-89" [ref=e904] [cursor=pointer]
                - cell [ref=e905]:
                  - generic [ref=e906] [cursor=pointer]:
                    - generic [ref=e908]:
                      - img "IND vehicle registration mark" [ref=e909]:
                        - generic [ref=e918]: IND
                      - text: TN-89
                    - paragraph [ref=e919]: Unassigned
                - cell [ref=e920]:
                  - generic [ref=e921] [cursor=pointer]:
                    - paragraph [ref=e922]: Eicher
                    - paragraph [ref=e923]: Dry Van
                - cell [ref=e924]:
                  - generic [ref=e925] [cursor=pointer]:
                    - paragraph [ref=e926]: 0 / 2,400 kg
                    - paragraph [ref=e928]: 0% loaded
                - cell [ref=e929]:
                  - generic [ref=e930] [cursor=pointer]:
                    - paragraph [ref=e931]: Diesel
                    - paragraph [ref=e932]: 100%
                - cell "Bhiwandi central hub" [ref=e933]
                - cell "Available" [ref=e935]
                - cell "2h ago" [ref=e938]
                - cell [ref=e940]:
                  - generic [ref=e941]:
                    - button "Edit TN-89" [ref=e942] [cursor=pointer]
                    - button "Delete TN-89" [ref=e946] [cursor=pointer]
              - row [ref=e950]:
                - cell [ref=e951]:
                  - checkbox "Select TN-09-AB" [ref=e952] [cursor=pointer]
                - cell [ref=e953]:
                  - generic [ref=e954] [cursor=pointer]:
                    - generic [ref=e956]:
                      - img "IND vehicle registration mark" [ref=e957]:
                        - generic [ref=e966]: IND
                      - text: TN-09-AB
                    - paragraph [ref=e967]: Unassigned
                - cell [ref=e968]:
                  - generic [ref=e969] [cursor=pointer]:
                    - paragraph [ref=e970]: Tata Ace Gold
                    - paragraph [ref=e971]: Dry Van
                - cell [ref=e972]:
                  - generic [ref=e973] [cursor=pointer]:
                    - paragraph [ref=e974]: 0 / 20,000 kg
                    - paragraph [ref=e976]: 0% loaded
                - cell [ref=e977]:
                  - generic [ref=e978] [cursor=pointer]:
                    - paragraph [ref=e979]: Diesel
                    - paragraph [ref=e980]: 100%
                - cell "Bhiwandi central hub" [ref=e981]
                - cell "Available" [ref=e983]
                - cell "2h ago" [ref=e986]
                - cell [ref=e988]:
                  - generic [ref=e989]:
                    - button "Edit TN-09-AB" [ref=e990] [cursor=pointer]
                    - button "Delete TN-09-AB" [ref=e994] [cursor=pointer]
              - row [ref=e998]:
                - cell [ref=e999]:
                  - checkbox "Select MH-04-JK-5514" [ref=e1000] [cursor=pointer]
                - cell [ref=e1001]:
                  - generic [ref=e1002] [cursor=pointer]:
                    - generic [ref=e1004]:
                      - img "IND vehicle registration mark" [ref=e1005]:
                        - generic [ref=e1014]: IND
                      - text: MH-04-JK-5514
                    - paragraph [ref=e1015]: Sample 3
                - cell [ref=e1016]:
                  - generic [ref=e1017] [cursor=pointer]:
                    - paragraph [ref=e1018]: Eicher Pro 2051
                    - paragraph [ref=e1019]: Dry Van
                - cell [ref=e1020]:
                  - generic [ref=e1021] [cursor=pointer]:
                    - paragraph [ref=e1022]: 0 / 20 kg
                    - paragraph [ref=e1024]: 0% loaded
                - cell [ref=e1025]:
                  - generic [ref=e1026] [cursor=pointer]:
                    - paragraph [ref=e1027]: Diesel
                    - paragraph [ref=e1028]: 53%
                - cell "New Delhi" [ref=e1029]
                - cell "Available" [ref=e1031]
                - cell "2h ago" [ref=e1034]
                - cell [ref=e1036]:
                  - generic [ref=e1037]:
                    - button "Edit MH-04-JK-5514" [ref=e1038] [cursor=pointer]
                    - button "Delete MH-04-JK-5514" [ref=e1042] [cursor=pointer]
              - row [ref=e1046]:
                - cell [ref=e1047]:
                  - checkbox "Select TN-70-TK-9051" [ref=e1048] [cursor=pointer]
                - cell [ref=e1049]:
                  - generic [ref=e1050] [cursor=pointer]:
                    - generic [ref=e1052]:
                      - img "IND vehicle registration mark" [ref=e1053]:
                        - generic [ref=e1062]: IND
                      - text: TN-70-TK-9051
                    - paragraph [ref=e1063]: Unassigned
                - cell [ref=e1064]:
                  - generic [ref=e1065] [cursor=pointer]:
                    - paragraph [ref=e1066]: Tata Ace
                    - paragraph [ref=e1067]: Open Body
                - cell [ref=e1068]:
                  - generic [ref=e1069] [cursor=pointer]:
                    - paragraph [ref=e1070]: 0 / 2,500 kg
                    - paragraph [ref=e1072]: 0% loaded
                - cell [ref=e1073]:
                  - generic [ref=e1074] [cursor=pointer]:
                    - paragraph [ref=e1075]: CNG
                    - paragraph [ref=e1076]: 100%
                - cell "Bhiwandi central hub" [ref=e1077]
                - cell "Available" [ref=e1079]
                - cell "3h ago" [ref=e1082]
                - cell [ref=e1084]:
                  - generic [ref=e1085]:
                    - button "Edit TN-70-TK-9051" [ref=e1086] [cursor=pointer]
                    - button "Delete TN-70-TK-9051" [ref=e1090] [cursor=pointer]
              - row [ref=e1094]:
                - cell [ref=e1095]:
                  - checkbox "Select TN-46-RX-2913" [ref=e1096] [cursor=pointer]
                - cell [ref=e1097]:
                  - generic [ref=e1098] [cursor=pointer]:
                    - generic [ref=e1100]:
                      - img "IND vehicle registration mark" [ref=e1101]:
                        - generic [ref=e1110]: IND
                      - text: TN-46-RX-2913
                    - paragraph [ref=e1111]: Unassigned
                - cell [ref=e1112]:
                  - generic [ref=e1113] [cursor=pointer]:
                    - paragraph [ref=e1114]: Tata Ace
                    - paragraph [ref=e1115]: Open Body
                - cell [ref=e1116]:
                  - generic [ref=e1117] [cursor=pointer]:
                    - paragraph [ref=e1118]: 0 / 2,500 kg
                    - paragraph [ref=e1120]: 0% loaded
                - cell [ref=e1121]:
                  - generic [ref=e1122] [cursor=pointer]:
                    - paragraph [ref=e1123]: CNG
                    - paragraph [ref=e1124]: 100%
                - cell "Bhiwandi central hub" [ref=e1125]
                - cell "Available" [ref=e1127]
                - cell "3h ago" [ref=e1130]
                - cell [ref=e1132]:
                  - generic [ref=e1133]:
                    - button "Edit TN-46-RX-2913" [ref=e1134] [cursor=pointer]
                    - button "Delete TN-46-RX-2913" [ref=e1138] [cursor=pointer]
              - row [ref=e1142]:
                - cell [ref=e1143]:
                  - checkbox "Select TN-03-WI-5973" [ref=e1144] [cursor=pointer]
                - cell [ref=e1145]:
                  - generic [ref=e1146] [cursor=pointer]:
                    - generic [ref=e1148]:
                      - img "IND vehicle registration mark" [ref=e1149]:
                        - generic [ref=e1158]: IND
                      - text: TN-03-WI-5973
                    - paragraph [ref=e1159]: Unassigned
                - cell [ref=e1160]:
                  - generic [ref=e1161] [cursor=pointer]:
                    - paragraph [ref=e1162]: Tata Ace
                    - paragraph [ref=e1163]: Dry Van
                - cell [ref=e1164]:
                  - generic [ref=e1165] [cursor=pointer]:
                    - paragraph [ref=e1166]: 0 / 2,500 kg
                    - paragraph [ref=e1168]: 0% loaded
                - cell [ref=e1169]:
                  - generic [ref=e1170] [cursor=pointer]:
                    - paragraph [ref=e1171]: CNG
                    - paragraph [ref=e1172]: 100%
                - cell "Bhiwandi central hub" [ref=e1173]
                - cell "Available" [ref=e1175]
                - cell "3h ago" [ref=e1178]
                - cell [ref=e1180]:
                  - generic [ref=e1181]:
                    - button "Edit TN-03-WI-5973" [ref=e1182] [cursor=pointer]
                    - button "Delete TN-03-WI-5973" [ref=e1186] [cursor=pointer]
              - row [ref=e1190]:
                - cell [ref=e1191]:
                  - checkbox "Select TN-34-AR-1832" [ref=e1192] [cursor=pointer]
                - cell [ref=e1193]:
                  - generic [ref=e1194] [cursor=pointer]:
                    - generic [ref=e1196]:
                      - img "IND vehicle registration mark" [ref=e1197]:
                        - generic [ref=e1206]: IND
                      - text: TN-34-AR-1832
                    - paragraph [ref=e1207]: Unassigned
                - cell [ref=e1208]:
                  - generic [ref=e1209] [cursor=pointer]:
                    - paragraph [ref=e1210]: Tata Ace
                    - paragraph [ref=e1211]: Dry Van
                - cell [ref=e1212]:
                  - generic [ref=e1213] [cursor=pointer]:
                    - paragraph [ref=e1214]: 0 / 2,500 kg
                    - paragraph [ref=e1216]: 0% loaded
                - cell [ref=e1217]:
                  - generic [ref=e1218] [cursor=pointer]:
                    - paragraph [ref=e1219]: CNG
                    - paragraph [ref=e1220]: 100%
                - cell "Bhiwandi central hub" [ref=e1221]
                - cell "Available" [ref=e1223]
                - cell "3h ago" [ref=e1226]
                - cell [ref=e1228]:
                  - generic [ref=e1229]:
                    - button "Edit TN-34-AR-1832" [ref=e1230] [cursor=pointer]
                    - button "Delete TN-34-AR-1832" [ref=e1234] [cursor=pointer]
              - row [ref=e1238]:
                - cell [ref=e1239]:
                  - checkbox "Select TN-89-KN-3932" [ref=e1240] [cursor=pointer]
                - cell [ref=e1241]:
                  - generic [ref=e1242] [cursor=pointer]:
                    - generic [ref=e1244]:
                      - img "IND vehicle registration mark" [ref=e1245]:
                        - generic [ref=e1254]: IND
                      - text: TN-89-KN-3932
                    - paragraph [ref=e1255]: Unassigned
                - cell [ref=e1256]:
                  - generic [ref=e1257] [cursor=pointer]:
                    - paragraph [ref=e1258]: Tata maximo
                    - paragraph [ref=e1259]: Dry Van
                - cell [ref=e1260]:
                  - generic [ref=e1261] [cursor=pointer]:
                    - paragraph [ref=e1262]: 0 / 400,000 kg
                    - paragraph [ref=e1264]: 0% loaded
                - cell [ref=e1265]:
                  - generic [ref=e1266] [cursor=pointer]:
                    - paragraph [ref=e1267]: Diesel
                    - paragraph [ref=e1268]: 100%
                - cell "Bhiwandi central hub" [ref=e1269]
                - cell "Available" [ref=e1271]
                - cell "3h ago" [ref=e1274]
                - cell [ref=e1276]:
                  - generic [ref=e1277]:
                    - button "Edit TN-89-KN-3932" [ref=e1278] [cursor=pointer]
                    - button "Delete TN-89-KN-3932" [ref=e1282] [cursor=pointer]
              - row [ref=e1286]:
                - cell [ref=e1287]:
                  - checkbox "Select TN-56-JN-1223" [ref=e1288] [cursor=pointer]
                - cell [ref=e1289]:
                  - generic [ref=e1290] [cursor=pointer]:
                    - generic [ref=e1292]:
                      - img "IND vehicle registration mark" [ref=e1293]:
                        - generic [ref=e1302]: IND
                      - text: TN-56-JN-1223
                    - paragraph [ref=e1303]: Unassigned
                - cell [ref=e1304]:
                  - generic [ref=e1305] [cursor=pointer]:
                    - paragraph [ref=e1306]: Tata sumo
                    - paragraph [ref=e1307]: Dry Van
                - cell [ref=e1308]:
                  - generic [ref=e1309] [cursor=pointer]:
                    - paragraph [ref=e1310]: 0 / 999,000 kg
                    - paragraph [ref=e1312]: 0% loaded
                - cell [ref=e1313]:
                  - generic [ref=e1314] [cursor=pointer]:
                    - paragraph [ref=e1315]: CNG
                    - paragraph [ref=e1316]: 100%
                - cell "Bhiwandi central hub" [ref=e1317]
                - cell "Available" [ref=e1319]
                - cell "3h ago" [ref=e1322]
                - cell [ref=e1324]:
                  - generic [ref=e1325]:
                    - button "Edit TN-56-JN-1223" [ref=e1326] [cursor=pointer]
                    - button "Delete TN-56-JN-1223" [ref=e1330] [cursor=pointer]
              - row [ref=e1334]:
                - cell [ref=e1335]:
                  - checkbox "Select TN-99-AK-1349" [ref=e1336] [cursor=pointer]
                - cell [ref=e1337]:
                  - generic [ref=e1338] [cursor=pointer]:
                    - generic [ref=e1340]:
                      - img "IND vehicle registration mark" [ref=e1341]:
                        - generic [ref=e1350]: IND
                      - text: TN-99-AK-1349
                    - paragraph [ref=e1351]: Unassigned
                - cell [ref=e1352]:
                  - generic [ref=e1353] [cursor=pointer]:
                    - paragraph [ref=e1354]: Tata maximo
                    - paragraph [ref=e1355]: Refrigerated
                - cell [ref=e1356]:
                  - generic [ref=e1357] [cursor=pointer]:
                    - paragraph [ref=e1358]: 0 / 200,000 kg
                    - paragraph [ref=e1360]: 0% loaded
                - cell [ref=e1361]:
                  - generic [ref=e1362] [cursor=pointer]:
                    - paragraph [ref=e1363]: CNG
                    - paragraph [ref=e1364]: 100%
                - cell "Bhiwandi central hub" [ref=e1365]
                - cell "Available" [ref=e1367]
                - cell "3h ago" [ref=e1370]
                - cell [ref=e1372]:
                  - generic [ref=e1373]:
                    - button "Edit TN-99-AK-1349" [ref=e1374] [cursor=pointer]
                    - button "Delete TN-99-AK-1349" [ref=e1378] [cursor=pointer]
              - row [ref=e1382]:
                - cell [ref=e1383]:
                  - checkbox "Select MH-32-780" [ref=e1384] [cursor=pointer]
                - cell [ref=e1385]:
                  - generic [ref=e1386] [cursor=pointer]:
                    - generic [ref=e1388]:
                      - img "IND vehicle registration mark" [ref=e1389]:
                        - generic [ref=e1398]: IND
                      - text: MH-32-780
                    - paragraph [ref=e1399]: Sample 6
                - cell [ref=e1400]:
                  - generic [ref=e1401] [cursor=pointer]:
                    - paragraph [ref=e1402]: "2029"
                    - paragraph [ref=e1403]: Dry Van
                - cell [ref=e1404]:
                  - generic [ref=e1405] [cursor=pointer]:
                    - paragraph [ref=e1406]: 0 / 20 kg
                    - paragraph [ref=e1408]: 0% loaded
                - cell [ref=e1409]:
                  - generic [ref=e1410] [cursor=pointer]:
                    - paragraph [ref=e1411]: Diesel
                    - paragraph [ref=e1412]: 100%
                - cell "Pune" [ref=e1413]
                - cell "Available" [ref=e1415]
                - cell "4h ago" [ref=e1418]
                - cell [ref=e1420]:
                  - generic [ref=e1421]:
                    - button "Edit MH-32-780" [ref=e1422] [cursor=pointer]
                    - button "Delete MH-32-780" [ref=e1426] [cursor=pointer]
          - navigation "Table pagination" [ref=e1430]:
            - generic [ref=e1431]:
              - generic [ref=e1432]:
                - text: Showing
                - generic [ref=e1433]: 1–25
                - text: of 89
              - generic [ref=e1434]:
                - text: Rows per page
                - combobox "Rows per page" [ref=e1435]:
                  - option "10"
                  - option "25" [selected]
                  - option "50"
            - generic "Pagination pages" [ref=e1436]:
              - button "Go to previous page" [disabled] [ref=e1437]: Previous
              - button "Go to page 1" [ref=e1438]: "1"
              - button "Go to page 2" [ref=e1439]: "2"
              - button "Go to page 3" [ref=e1440]: "3"
              - button "Go to page 4" [ref=e1441]: "4"
              - button "Go to next page" [ref=e1442]: Next
```

# Test source

```ts
  48  |     await expect(fleet.hubTitle).toHaveText('Select operational hub', slow);
  49  |   });
  50  | 
  51  |  await test.step('3 Select hub', async () => {
  52  |     await fleet.waitForHubs();
  53  |     await fleet.selectHub();
  54  |     // dashboard, or a saved onboarding page
  55  |     await expect(page).toHaveURL(/\/(app|auth\/onboarding)/, slow);
  56  |   });
  57  | 
  58  |   const at = (part) => page.url().includes('/onboarding/' + part);
  59  | 
  60  |   // on the dashboard: open onboarding from the menu
  61  |   if (!page.url().includes('/onboarding')) {
  62  |     await fleet.scrollAndClick(fleet.onboardingMenu);
  63  |     await expect(page).toHaveURL(/onboarding/, slow);
  64  |   }
  65  | 
  66  |   // each step runs only if its page is still pending
  67  |   if (!at('fleet') && !at('territories') && !at('rbac')) {
  68  |     await test.step('4 Organization', async () => {
  69  |       await expect(fleet.orgName).toHaveValue(/.+/, slow);
  70  |       await fleet.scrollAndClick(fleet.continueButton);
  71  |       await expect(page).toHaveURL(/onboarding\/fleet/, slow);
  72  |     });
  73  |   }
  74  | 
  75  |   if (at('fleet')) {
  76  |     await test.step('5 Fleet and vehicles', async () => {
  77  |       await fleet.scrollAndClick(fleet.usersButton);
  78  |       await expect(page).toHaveURL(/territories/, slow);
  79  |     });
  80  |   }
  81  | 
  82  |   if (at('territories')) {
  83  |     await test.step('6 Users and roles', async () => {
  84  |       await fleet.scrollDown(fleet.rolesButton);
  85  |       await fleet.scrollAndClick(fleet.rolesButton);
  86  |       await expect(page).toHaveURL(/rbac/, slow);
  87  |     });
  88  |   }
  89  | 
  90  |   await test.step('7 Roles and permission', async () => {
  91  |     await fleet.scrollAndClick(fleet.confirmButton);
  92  |     await expect(fleet.completeTitle).toHaveText('Organization Onboarding Complete', slow);
  93  |   });
  94  | 
  95  |   await test.step('8 Enter dashboard', async () => {
  96  |     await fleet.scrollAndClick(fleet.dashboardButton);
  97  |     await expect(page).toHaveURL(/\/app/, slow);
  98  |   });
  99  |   // ---------- positive and negative checks: Fleet Management only ----------
  100 |   await test.step('9 Positive - Fleet Management', async () => {
  101 |     await fleet.openFleet();
  102 |     await expect(page).toHaveURL(/app\/fleet/);
  103 |     await expect(fleet.addButton).toBeEnabled();
  104 |   });
  105 | 
  106 |   const rows = page.getByRole('checkbox'); // one checkbox for each vehicle row
  107 | 
  108 |   await test.step('10 Status tabs', async () => {
  109 |     for (const name of ['All', 'Available', 'Assigned', 'On route', 'Delayed', 'Maintenance', 'Offline']) {
  110 |       const tab = page.getByRole('button', { name: new RegExp('^' + name + '\\s*\\d+') });
  111 |       const count = Number((await tab.innerText()).match(/\d+/)[0]);
  112 |       await tab.click();
  113 |       if (count === 0) await expect.soft(rows, name + ' should be empty').toHaveCount(0);
  114 |       else await expect.soft(rows, name + ' should show vehicles').not.toHaveCount(0);
  115 |     }
  116 |     await page.getByRole('button', { name: /^All\s*\d+/ }).click();
  117 |   });
  118 | 
  119 |   await test.step('11 Zone and Powertrain dropdowns', async () => {
  120 |     for (const word of ['Hub Zones', 'Powertrains']) {
  121 |       const dropdown = page.locator('select').filter({ hasText: word });
  122 |       const count = await dropdown.locator('option').count();
  123 |       for (let i = 0; i < count; i++) {
  124 |         const value = await dropdown.locator('option').nth(i).evaluate((o) => o.value);
  125 |         await dropdown.selectOption({ index: i });
  126 |         await expect.soft(dropdown).toHaveValue(value);
  127 |         await page.waitForTimeout(1000);
  128 |       }
  129 |       await dropdown.selectOption({ index: 0 });
  130 |     }
  131 | 
  132 |     // negative: when CNG is selected, no Diesel vehicle should be shown
  133 |     const powertrain = page.locator('select').filter({ hasText: 'Powertrains' });
  134 |     const names = await powertrain.locator('option').allTextContents();
  135 |     const cng = names.findIndex((text) => text.includes('CNG'));
  136 |     if (cng >= 0) {
  137 |       await powertrain.selectOption({ index: cng });
  138 |       const diesel = page.locator("xpath=//*[not(self::option)][normalize-space(text())='Diesel']");
  139 |       await expect.soft(diesel, 'powertrain filter shows Diesel for CNG').toHaveCount(0);
  140 |       await powertrain.selectOption({ index: 0 });
  141 |     }
  142 |   });
  143 | 
  144 |   await test.step('12 Filter - positive and negative', async () => {
  145 |     const reg = /^[A-Z]{2}-\d{2}-[A-Z]{2}-\d{4}$/;
  146 |     const found = page.getByText(reg, { exact: true });
  147 | 
> 148 |     await fleet.filterBox.fill(reg);
      |                           ^ Error: locator.fill: value: expected string, got object
  149 |     await expect.soft(found, 'filter by registration').toHaveCount(1);
  150 |     await fleet.filterBox.fill(reg.toLowerCase());
  151 |     await expect.soft(found, 'filter with small letters').toHaveCount(1);
  152 |     await fleet.filterBox.fill('XX-00-XX-0000');
  153 |     await expect.soft(rows, 'wrong number should show nothing').toHaveCount(0);
  154 |     await fleet.filterBox.fill('');
  155 |   });
  156 | 
  157 |   // fill the popup, register, then close it if it is still open
  158 |   const tryVehicle = async (title, change, shouldSave) => {
  159 |     await test.step(title, async () => {
  160 |       await fleet.fillVehicle({ ...vehicle(), ...change });
  161 |       await fleet.register();
  162 |       await page.waitForTimeout(3000);
  163 |       await expect.soft(fleet.popupTitle, title).toHaveCount(shouldSave ? 0 : 1);
  164 |       if (await fleet.popupTitle.isVisible()) await fleet.cancelButton.click();
  165 |     });
  166 |   };
  167 | 
  168 |   for (const [name, change] of negativeVehicle) {
  169 |     await tryVehicle('13 Negative add vehicle - ' + name, change, false);
  170 |   }
  171 |   for (const [name, change] of optionalFields) {
  172 |     await tryVehicle('14 Optional field - ' + name, change, true);
  173 |   }
  174 | 
  175 |   const data = vehicle();
  176 |   await test.step('15 Positive - add vehicle', async () => {
  177 |     await fleet.fillVehicle(data);
  178 |     await expect.soft(fleet.homeTerminal, 'home terminal node is not working').toHaveValue(/.+/);
  179 |     const corridor = page.locator('select').filter({ hasText: 'Add corridor' });
  180 |     if ((await corridor.locator('option').count()) > 1) await corridor.selectOption({ index: 1 });
  181 |     await fleet.register();
  182 |     await expect.soft(fleet.popupTitle, 'vehicle not saved').toHaveCount(0);
  183 |     if (await fleet.popupTitle.isVisible()) await fleet.cancelButton.click();
  184 |     await fleet.filterBox.fill(data.reg);
  185 |     await expect.soft(page.getByText(data.reg, { exact: true })).toHaveCount(1);
  186 |     await fleet.filterBox.fill('');
  187 |   });
  188 | 
  189 |   await tryVehicle('16 Negative add vehicle - same registration again', { reg: data.reg }, false);
  190 | 
  191 |   await test.step('17 Negative - cancel should not save', async () => {
  192 |     const cancelled = { ...vehicle(), reg: 'TN-12-CC-' + String(Date.now()).slice(-4) };
  193 |     await fleet.fillVehicle(cancelled);
  194 |     await fleet.cancelButton.click();
  195 |     await expect.soft(fleet.popupTitle).toHaveCount(0);
  196 |     await fleet.filterBox.fill(cancelled.reg);
  197 |     await expect.soft(page.getByText(cancelled.reg, { exact: true })).toHaveCount(0);
  198 |     await fleet.filterBox.fill('');
  199 |   });
  200 | 
  201 |   await test.step('18 Export CSV', async () => {
  202 |     const waiting = page.waitForEvent('download', { timeout: 10000 }).catch(() => null);
  203 |     await page.getByRole('button', { name: /Export CSV/ }).click();
  204 |     await expect.soft(page.getByText(/no vehicles? to export/i), 'says no vehicle to export').toHaveCount(0);
  205 |     expect.soft(await waiting, 'export CSV is not working').not.toBeNull();
  206 |   });
  207 | });
  208 | 
```