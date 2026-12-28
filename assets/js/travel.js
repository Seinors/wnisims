(function() {
  if (window.__wniTravelFlightInit) return;
  window.__wniTravelFlightInit = true;

  // 1,060 real-world airports: IATA|Airport|City|Region|Country|Continent|lat|lng
  const RAW_AIRPORTS = ["CGK|Soekarno-Hatta International|Jakarta|DKI Jakarta|Indonesia|Asia|-6.126|106.656","HLP|Halim Perdanakusuma International|Jakarta|DKI Jakarta|Indonesia|Asia|-6.267|106.891","SUB|Juanda International|Surabaya|Jawa Timur|Indonesia|Asia|-7.380|112.787","DPS|I Gusti Ngurah Rai International|Denpasar|Bali|Indonesia|Asia|-8.748|115.167","UPG|Sultan Hasanuddin International|Makassar|Sulawesi Selatan|Indonesia|Asia|-5.062|119.554","KNO|Kualanamu International|Medan|Sumatera Utara|Indonesia|Asia|3.642|98.885","YIA|Yogyakarta International|Kulon Progo|DI Yogyakarta|Indonesia|Asia|-7.900|110.054","JOG|Adisutjipto|Yogyakarta|DI Yogyakarta|Indonesia|Asia|-7.788|110.432","BDO|Husein Sastranegara|Bandung|Jawa Barat|Indonesia|Asia|-6.901|107.576","KJT|Kertajati International|Majalengka|Jawa Barat|Indonesia|Asia|-6.657|108.163","SRG|Jenderal Ahmad Yani International|Semarang|Jawa Tengah|Indonesia|Asia|-6.971|110.374","SOC|Adi Soemarmo International|Solo|Jawa Tengah|Indonesia|Asia|-7.516|110.757","MLG|Abdul Rachman Saleh|Malang|Jawa Timur|Indonesia|Asia|-7.927|112.714","BWX|Banyuwangi|Banyuwangi|Jawa Timur|Indonesia|Asia|-8.310|114.340","LOP|Zainuddin Abdul Madjid International|Lombok|NTB|Indonesia|Asia|-8.757|116.277","LBJ|Komodo International|Labuan Bajo|NTT|Indonesia|Asia|-8.487|119.889","KOE|El Tari International|Kupang|NTT|Indonesia|Asia|-10.172|123.671","BPN|Sultan Aji Muhammad Sulaiman Sepinggan|Balikpapan|Kalimantan Timur|Indonesia|Asia|-1.268|116.894","AAP|Aji Pangeran Tumenggung Pranoto|Samarinda|Kalimantan Timur|Indonesia|Asia|-0.374|117.249","BDJ|Syamsudin Noor International|Banjarmasin|Kalimantan Selatan|Indonesia|Asia|-3.442|114.763","PNK|Supadio International|Pontianak|Kalimantan Barat|Indonesia|Asia|-0.151|109.404","PKY|Tjilik Riwut|Palangkaraya|Kalimantan Tengah|Indonesia|Asia|-2.225|113.943","TRK|Juwata International|Tarakan|Kalimantan Utara|Indonesia|Asia|3.327|117.566","PLM|Sultan Mahmud Badaruddin II|Palembang|Sumatera Selatan|Indonesia|Asia|-2.898|104.700","PKU|Sultan Syarif Kasim II|Pekanbaru|Riau|Indonesia|Asia|0.461|101.445","BTH|Hang Nadim International|Batam|Kepulauan Riau|Indonesia|Asia|1.121|104.119","TNJ|Raja Haji Fisabilillah|Tanjungpinang|Kepulauan Riau|Indonesia|Asia|0.923|104.532","PDG|Minangkabau International|Padang|Sumatera Barat|Indonesia|Asia|-0.787|100.280","BTJ|Sultan Iskandar Muda International|Banda Aceh|Aceh|Indonesia|Asia|5.524|95.420","TKG|Radin Inten II|Bandar Lampung|Lampung|Indonesia|Asia|-5.242|105.179","BKS|Fatmawati Soekarno|Bengkulu|Bengkulu|Indonesia|Asia|-3.864|102.339","DJB|Sultan Thaha|Jambi|Jambi|Indonesia|Asia|-1.638|103.644","PGK|Depati Amir|Pangkalpinang|Bangka Belitung|Indonesia|Asia|-2.162|106.139","TJQ|H.A.S. Hanandjoeddin|Tanjung Pandan|Bangka Belitung|Indonesia|Asia|-2.746|107.755","MDC|Sam Ratulangi International|Manado|Sulawesi Utara|Indonesia|Asia|1.549|124.926","GTO|Djalaluddin|Gorontalo|Gorontalo|Indonesia|Asia|0.637|122.850","PLW|Mutiara SIS Al-Jufrie|Palu|Sulawesi Tengah|Indonesia|Asia|-0.918|119.910","KDI|Haluoleo|Kendari|Sulawesi Tenggara|Indonesia|Asia|-4.082|122.418","AMQ|Pattimura International|Ambon|Maluku|Indonesia|Asia|-3.710|128.089","TTE|Sultan Babullah|Ternate|Maluku Utara|Indonesia|Asia|0.831|127.381","SOQ|Domine Eduard Osok|Sorong|Papua Barat Daya|Indonesia|Asia|-0.892|131.287","MKW|Rendani|Manokwari|Papua Barat|Indonesia|Asia|-0.892|134.049","DJJ|Sentani International|Jayapura|Papua|Indonesia|Asia|-2.577|140.516","TIM|Mozes Kilangin|Timika|Papua Tengah|Indonesia|Asia|-4.528|136.887","MKQ|Mopah|Merauke|Papua Selatan|Indonesia|Asia|-8.520|140.418","BIK|Frans Kaisiepo|Biak|Papua|Indonesia|Asia|-1.190|136.108","MOF|Frans Xavier Seda|Maumere|NTT|Indonesia|Asia|-8.641|122.237","ENE|H. Hasan Aroeboesman|Ende|NTT|Indonesia|Asia|-8.849|121.661","WGP|Umbu Mehang Kunda|Waingapu|NTT|Indonesia|Asia|-9.670|120.302","BMU|Sultan Muhammad Salahuddin|Bima|NTB|Indonesia|Asia|-8.540|118.687","SWQ|Sultan Muhammad Kaharuddin III|Sumbawa Besar|NTB|Indonesia|Asia|-8.489|117.412","PWL|Jenderal Besar Soedirman|Purbalingga|Jawa Tengah|Indonesia|Asia|-7.459|109.413","TSY|Wiriadinata|Tasikmalaya|Jawa Barat|Indonesia|Asia|-7.346|108.246","PCB|Pondok Cabe|Tangerang Selatan|Banten|Indonesia|Asia|-6.337|106.765","SMQ|H. Asan|Sampit|Kalimantan Tengah|Indonesia|Asia|-2.500|112.976","PKN|Iskandar|Pangkalan Bun|Kalimantan Tengah|Indonesia|Asia|-2.705|111.673","BEJ|Kalimarau|Berau|Kalimantan Timur|Indonesia|Asia|2.155|117.432","NNX|Nunukan|Nunukan|Kalimantan Utara|Indonesia|Asia|4.137|117.667","DTB|Sisingamangaraja XII (Silangit)|Siborong-borong|Sumatera Utara|Indonesia|Asia|2.260|98.995","AEG|Aek Godang|Padangsidimpuan|Sumatera Utara|Indonesia|Asia|1.401|99.431","GNS|Binaka|Gunungsitoli|Sumatera Utara|Indonesia|Asia|1.166|97.705","LLG|Silampari|Lubuklinggau|Sumatera Selatan|Indonesia|Asia|-3.288|102.912","SBG|Maimun Saleh|Sabang|Aceh|Indonesia|Asia|5.874|95.340","LSW|Malikus Saleh|Lhokseumawe|Aceh|Indonesia|Asia|5.227|96.950","LUW|Syukuran Aminuddin Amir|Luwuk|Sulawesi Tengah|Indonesia|Asia|-1.039|122.772","KAZ|Kuabang|Kao|Maluku Utara|Indonesia|Asia|1.174|127.899","WMX|Wamena|Wamena|Papua Pegunungan|Indonesia|Asia|-4.103|138.957","NBX|Douw Aturure|Nabire|Papua Tengah|Indonesia|Asia|-3.368|135.496","FKQ|Siboru Fakfak|Fakfak|Papua Barat|Indonesia|Asia|-2.920|132.267","KNG|Utarom|Kaimana|Papua Barat|Indonesia|Asia|-3.644|133.696","LUV|Karel Sadsuitubun|Tual|Maluku|Indonesia|Asia|-5.662|132.732","BUW|Betoambari|Baubau|Sulawesi Tenggara|Indonesia|Asia|-5.487|122.569","KWB|Sultan Bantilan|Tolitoli|Sulawesi Tengah|Indonesia|Asia|1.124|120.793","SIN|Changi International|Singapore|Central|Singapore|Asia|1.350|103.994","XSP|Seletar|Singapore|North-East|Singapore|Asia|1.417|103.868","KUL|Kuala Lumpur International|Sepang|Selangor|Malaysia|Asia|2.746|101.710","SZB|Sultan Abdul Aziz Shah|Subang|Selangor|Malaysia|Asia|3.131|101.549","PEN|Penang International|Bayan Lepas|Penang|Malaysia|Asia|5.297|100.277","JHB|Senai International|Johor Bahru|Johor|Malaysia|Asia|1.641|103.670","LGK|Langkawi International|Langkawi|Kedah|Malaysia|Asia|6.330|99.729","BKI|Kota Kinabalu International|Kota Kinabalu|Sabah|Malaysia|Asia|5.937|116.051","KCH|Kuching International|Kuching|Sarawak|Malaysia|Asia|1.485|110.347","MYY|Miri|Miri|Sarawak|Malaysia|Asia|4.322|113.987","SBW|Sibu|Sibu|Sarawak|Malaysia|Asia|2.262|111.985","TWU|Tawau|Tawau|Sabah|Malaysia|Asia|4.313|118.122","SDK|Sandakan|Sandakan|Sabah|Malaysia|Asia|5.901|118.059","IPH|Sultan Azlan Shah|Ipoh|Perak|Malaysia|Asia|4.568|101.092","KBR|Sultan Ismail Petra|Kota Bharu|Kelantan|Malaysia|Asia|6.167|102.293","TGG|Sultan Mahmud|Kuala Terengganu|Terengganu|Malaysia|Asia|5.383|103.103","KUA|Sultan Haji Ahmad Shah|Kuantan|Pahang|Malaysia|Asia|3.775|103.209","AOR|Sultan Abdul Halim|Alor Setar|Kedah|Malaysia|Asia|6.190|100.398","MKZ|Melaka International|Melaka|Melaka|Malaysia|Asia|2.263|102.252","BTU|Bintulu|Bintulu|Sarawak|Malaysia|Asia|3.124|113.020","LBU|Labuan|Labuan|Labuan|Malaysia|Asia|5.301|115.250","BWN|Brunei International|Bandar Seri Begawan|Brunei-Muara|Brunei|Asia|4.944|114.928","BKK|Suvarnabhumi International|Bangkok|Samut Prakan|Thailand|Asia|13.681|100.747","DMK|Don Mueang International|Bangkok|Bangkok|Thailand|Asia|13.913|100.607","HKT|Phuket International|Phuket|Phuket|Thailand|Asia|8.113|98.317","CNX|Chiang Mai International|Chiang Mai|Chiang Mai|Thailand|Asia|18.767|98.963","USM|Samui|Koh Samui|Surat Thani|Thailand|Asia|9.548|100.062","KBV|Krabi International|Krabi|Krabi|Thailand|Asia|8.099|98.986","HDY|Hat Yai International|Hat Yai|Songkhla|Thailand|Asia|6.933|100.393","UTP|U-Tapao International|Pattaya|Rayong|Thailand|Asia|12.680|101.005","CEI|Mae Fah Luang International|Chiang Rai|Chiang Rai|Thailand|Asia|19.952|99.883","KKC|Khon Kaen|Khon Kaen|Khon Kaen|Thailand|Asia|16.467|102.784","UTH|Udon Thani International|Udon Thani|Udon Thani|Thailand|Asia|17.386|102.788","URT|Surat Thani International|Surat Thani|Surat Thani|Thailand|Asia|9.133|99.136","UBP|Ubon Ratchathani|Ubon Ratchathani|Ubon Ratchathani|Thailand|Asia|15.251|104.870","NST|Nakhon Si Thammarat|Nakhon Si Thammarat|Nakhon Si Thammarat|Thailand|Asia|8.540|99.945","SGN|Tan Son Nhat International|Ho Chi Minh City|Southern|Vietnam|Asia|10.819|106.652","HAN|Noi Bai International|Hanoi|Northern|Vietnam|Asia|21.221|105.807","DAD|Da Nang International|Da Nang|Central|Vietnam|Asia|16.044|108.199","CXR|Cam Ranh International|Nha Trang|Khanh Hoa|Vietnam|Asia|11.998|109.219","PQC|Phu Quoc International|Phu Quoc|Kien Giang|Vietnam|Asia|10.170|103.993","HPH|Cat Bi International|Haiphong|Northern|Vietnam|Asia|20.819|106.725","HUI|Phu Bai International|Hue|Thua Thien Hue|Vietnam|Asia|16.401|107.703","DLI|Lien Khuong|Da Lat|Lam Dong|Vietnam|Asia|11.750|108.367","VCA|Can Tho International|Can Tho|Mekong Delta|Vietnam|Asia|10.085|105.712","VII|Vinh International|Vinh|Nghe An|Vietnam|Asia|18.738|105.671","MNL|Ninoy Aquino International|Manila|Metro Manila|Philippines|Asia|14.509|121.020","CRK|Clark International|Angeles|Pampanga|Philippines|Asia|15.186|120.560","CEB|Mactan-Cebu International|Cebu|Central Visayas|Philippines|Asia|10.307|123.979","DVO|Francisco Bangoy International|Davao|Davao del Sur|Philippines|Asia|7.125|125.646","MPH|Godofredo P. Ramos (Caticlan)|Boracay|Aklan|Philippines|Asia|11.924|121.954","KLO|Kalibo International|Kalibo|Aklan|Philippines|Asia|11.679|122.376","ILO|Iloilo International|Iloilo|Western Visayas|Philippines|Asia|10.833|122.493","PPS|Puerto Princesa International|Puerto Princesa|Palawan|Philippines|Asia|9.742|118.759","TAG|Bohol-Panglao International|Panglao|Bohol|Philippines|Asia|9.564|123.771","BCD|Bacolod-Silay|Bacolod|Negros Occidental|Philippines|Asia|10.776|123.015","CGY|Laguindingan|Cagayan de Oro|Misamis Oriental|Philippines|Asia|8.612|124.456","ZAM|Zamboanga International|Zamboanga|Zamboanga|Philippines|Asia|6.922|122.060","PNH|Phnom Penh International|Phnom Penh|Phnom Penh|Cambodia|Asia|11.547|104.844","SAI|Siem Reap-Angkor International|Siem Reap|Siem Reap|Cambodia|Asia|13.369|104.219","KOS|Sihanouk International|Sihanoukville|Preah Sihanouk|Cambodia|Asia|10.580|103.637","VTE|Wattay International|Vientiane|Vientiane|Laos|Asia|17.988|102.563","LPQ|Luang Prabang International|Luang Prabang|Luang Prabang|Laos|Asia|19.897|102.161","PKZ|Pakse International|Pakse|Champasak|Laos|Asia|15.132|105.781","RGN|Yangon International|Yangon|Yangon|Myanmar|Asia|16.907|96.133","MDL|Mandalay International|Mandalay|Mandalay|Myanmar|Asia|21.702|95.978","NYU|Nyaung U|Bagan|Mandalay|Myanmar|Asia|21.179|94.930","DIL|Presidente Nicolau Lobato International|Dili|Dili|Timor-Leste|Asia|-8.547|125.525","HND|Haneda International|Tokyo|Tokyo|Japan|Asia|35.552|139.780","NRT|Narita International|Tokyo|Chiba|Japan|Asia|35.765|140.386","KIX|Kansai International|Osaka|Osaka|Japan|Asia|34.435|135.244","ITM|Osaka Itami|Osaka|Osaka|Japan|Asia|34.785|135.438","NGO|Chubu Centrair International|Nagoya|Aichi|Japan|Asia|34.858|136.805","CTS|New Chitose|Sapporo|Hokkaido|Japan|Asia|42.775|141.692","FUK|Fukuoka|Fukuoka|Fukuoka|Japan|Asia|33.586|130.451","OKA|Naha|Okinawa|Okinawa|Japan|Asia|26.196|127.646","KOJ|Kagoshima|Kagoshima|Kagoshima|Japan|Asia|31.803|130.719","KMJ|Kumamoto|Kumamoto|Kumamoto|Japan|Asia|32.837|130.855","HIJ|Hiroshima|Hiroshima|Hiroshima|Japan|Asia|34.436|132.919","SDJ|Sendai|Sendai|Miyagi|Japan|Asia|38.140|140.917","KMQ|Komatsu|Kanazawa|Ishikawa|Japan|Asia|36.395|136.407","OIT|Oita|Oita|Oita|Japan|Asia|33.479|131.737","MYJ|Matsuyama|Matsuyama|Ehime|Japan|Asia|33.827|132.700","TAK|Takamatsu|Takamatsu|Kagawa|Japan|Asia|34.214|134.016","NGS|Nagasaki|Nagasaki|Nagasaki|Japan|Asia|32.917|129.914","KMI|Miyazaki|Miyazaki|Miyazaki|Japan|Asia|31.877|131.449","HKD|Hakodate|Hakodate|Hokkaido|Japan|Asia|41.770|140.822","ASJ|Amami|Amami|Kagoshima|Japan|Asia|28.431|129.713","ISG|New Ishigaki|Ishigaki|Okinawa|Japan|Asia|24.396|124.245","MMY|Miyako|Miyako|Okinawa|Japan|Asia|24.783|125.295","OKJ|Okayama|Okayama|Okayama|Japan|Asia|34.757|133.855","AOJ|Aomori|Aomori|Aomori|Japan|Asia|40.733|140.689","AXT|Akita|Akita|Akita|Japan|Asia|39.616|140.219","KIJ|Niigata|Niigata|Niigata|Japan|Asia|37.956|139.111","TOY|Toyama|Toyama|Toyama|Japan|Asia|36.648|137.188","FSZ|Mt. Fuji Shizuoka|Shizuoka|Shizuoka|Japan|Asia|34.796|138.189","KCZ|Kochi|Kochi|Kochi|Japan|Asia|33.546|133.669","TKS|Tokushima|Tokushima|Tokushima|Japan|Asia|34.133|134.607","YGJ|Miho-Yonago|Yonago|Tottori|Japan|Asia|35.492|133.236","IZO|Izumo|Izumo|Shimane|Japan|Asia|35.414|132.890","AKJ|Asahikawa|Asahikawa|Hokkaido|Japan|Asia|43.671|142.447","KUH|Kushiro|Kushiro|Hokkaido|Japan|Asia|43.041|144.193","ICN|Incheon International|Seoul|Incheon|South Korea|Asia|37.469|126.451","GMP|Gimpo International|Seoul|Seoul|South Korea|Asia|37.558|126.791","PUS|Gimhae International|Busan|Busan|South Korea|Asia|35.179|128.938","CJU|Jeju International|Jeju|Jeju|South Korea|Asia|33.511|126.493","TAE|Daegu International|Daegu|Daegu|South Korea|Asia|35.894|128.659","CJJ|Cheongju International|Cheongju|North Chungcheong|South Korea|Asia|36.717|127.499","MWX|Muan International|Muan|South Jeolla|South Korea|Asia|34.991|126.383","KWJ|Gwangju|Gwangju|Gwangju|South Korea|Asia|35.126|126.809","RSU|Yeosu|Yeosu|South Jeolla|South Korea|Asia|34.842|127.617","USN|Ulsan|Ulsan|Ulsan|South Korea|Asia|35.593|129.352","YNY|Yangyang International|Yangyang|Gangwon|South Korea|Asia|38.061|128.669","TPE|Taiwan Taoyuan International|Taipei|Taoyuan|Taiwan|Asia|25.078|121.233","TSA|Taipei Songshan|Taipei|Taipei|Taiwan|Asia|25.069|121.552","KHH|Kaohsiung International|Kaohsiung|Kaohsiung|Taiwan|Asia|22.577|120.350","RMQ|Taichung International|Taichung|Taichung|Taiwan|Asia|24.265|120.621","TNN|Tainan|Tainan|Tainan|Taiwan|Asia|22.950|120.206","HUN|Hualien|Hualien|Hualien|Taiwan|Asia|24.023|121.618","HKG|Hong Kong International|Hong Kong|New Territories|Hong Kong|Asia|22.309|113.915","MFM|Macau International|Macau|Taipa|Macau|Asia|22.150|113.592","UBN|Chinggis Khaan International|Ulaanbaatar|Tov|Mongolia|Asia|47.647|106.820","PEK|Beijing Capital International|Beijing|Beijing|China|Asia|40.080|116.585","PKX|Beijing Daxing International|Beijing|Beijing|China|Asia|39.510|116.411","PVG|Shanghai Pudong International|Shanghai|Shanghai|China|Asia|31.143|121.805","SHA|Shanghai Hongqiao International|Shanghai|Shanghai|China|Asia|31.198|121.336","CAN|Guangzhou Baiyun International|Guangzhou|Guangdong|China|Asia|23.392|113.299","SZX|Shenzhen Bao'an International|Shenzhen|Guangdong|China|Asia|22.639|113.811","CTU|Chengdu Shuangliu International|Chengdu|Sichuan|China|Asia|30.578|103.947","TFU|Chengdu Tianfu International|Chengdu|Sichuan|China|Asia|30.312|104.445","CKG|Chongqing Jiangbei International|Chongqing|Chongqing|China|Asia|29.719|106.642","XIY|Xi'an Xianyang International|Xi'an|Shaanxi|China|Asia|34.447|108.752","HGH|Hangzhou Xiaoshan International|Hangzhou|Zhejiang|China|Asia|30.230|120.434","NKG|Nanjing Lukou International|Nanjing|Jiangsu|China|Asia|31.742|118.862","KMG|Kunming Changshui International|Kunming|Yunnan|China|Asia|25.102|102.929","WUH|Wuhan Tianhe International|Wuhan|Hubei|China|Asia|30.784|114.208","XMN|Xiamen Gaoqi International|Xiamen|Fujian|China|Asia|24.544|118.128","CSX|Changsha Huanghua International|Changsha|Hunan|China|Asia|28.189|113.220","TSN|Tianjin Binhai International|Tianjin|Tianjin|China|Asia|39.124|117.346","TAO|Qingdao Jiaodong International|Qingdao|Shandong|China|Asia|36.365|120.088","DLC|Dalian Zhoushuizi International|Dalian|Liaoning|China|Asia|38.966|121.539","SHE|Shenyang Taoxian International|Shenyang|Liaoning|China|Asia|41.640|123.483","HRB|Harbin Taiping International|Harbin|Heilongjiang|China|Asia|45.623|126.250","CGO|Zhengzhou Xinzheng International|Zhengzhou|Henan|China|Asia|34.520|113.841","TNA|Jinan Yaoqiang International|Jinan|Shandong|China|Asia|36.857|117.216","FOC|Fuzhou Changle International|Fuzhou|Fujian|China|Asia|25.935|119.663","HAK|Haikou Meilan International|Haikou|Hainan|China|Asia|19.935|110.459","SYX|Sanya Phoenix International|Sanya|Hainan|China|Asia|18.303|109.412","NNG|Nanning Wuxu International|Nanning|Guangxi|China|Asia|22.608|108.172","KWL|Guilin Liangjiang International|Guilin|Guangxi|China|Asia|25.218|110.039","KWE|Guiyang Longdongbao International|Guiyang|Guizhou|China|Asia|26.538|106.801","LHW|Lanzhou Zhongchuan International|Lanzhou|Gansu|China|Asia|36.515|103.620","URC|Urumqi Diwopu International|Urumqi|Xinjiang|China|Asia|43.907|87.474","TYN|Taiyuan Wusu International|Taiyuan|Shanxi|China|Asia|37.747|112.628","HFE|Hefei Xinqiao International|Hefei|Anhui|China|Asia|31.988|116.976","KHN|Nanchang Changbei International|Nanchang|Jiangxi|China|Asia|28.865|115.900","NGB|Ningbo Lishe International|Ningbo|Zhejiang|China|Asia|29.827|121.462","WNZ|Wenzhou Longwan International|Wenzhou|Zhejiang|China|Asia|27.912|120.852","ZUH|Zhuhai Jinwan|Zhuhai|Guangdong|China|Asia|22.006|113.376","SWA|Jieyang Chaoshan International|Shantou|Guangdong|China|Asia|23.552|116.503","WUX|Sunan Shuofang International|Wuxi|Jiangsu|China|Asia|31.494|120.429","CGQ|Changchun Longjia International|Changchun|Jilin|China|Asia|43.996|125.685","HET|Hohhot Baita International|Hohhot|Inner Mongolia|China|Asia|40.851|111.824","LXA|Lhasa Gonggar|Lhasa|Tibet|China|Asia|29.298|90.912","INC|Yinchuan Hedong International|Yinchuan|Ningxia|China|Asia|38.322|106.392","XNN|Xining Caojiabao International|Xining|Qinghai|China|Asia|36.528|102.043","LJG|Lijiang Sanyi International|Lijiang|Yunnan|China|Asia|26.679|100.246","DYG|Zhangjiajie Hehua International|Zhangjiajie|Hunan|China|Asia|29.103|110.443","DEL|Indira Gandhi International|New Delhi|Delhi|India|Asia|28.567|77.103","BOM|Chhatrapati Shivaji Maharaj Intl|Mumbai|Maharashtra|India|Asia|19.090|72.866","BLR|Kempegowda International|Bengaluru|Karnataka|India|Asia|13.199|77.707","MAA|Chennai International|Chennai|Tamil Nadu|India|Asia|12.994|80.171","CCU|Netaji Subhas Chandra Bose Intl|Kolkata|West Bengal|India|Asia|22.655|88.447","HYD|Rajiv Gandhi International|Hyderabad|Telangana|India|Asia|17.240|78.429","COK|Cochin International|Kochi|Kerala|India|Asia|10.152|76.402","AMD|Sardar Vallabhbhai Patel Intl|Ahmedabad|Gujarat|India|Asia|23.077|72.635","PNQ|Pune International|Pune|Maharashtra|India|Asia|18.582|73.920","GOI|Dabolim|Goa|Goa|India|Asia|15.381|73.831","GOX|Manohar International|Mopa|Goa|India|Asia|15.724|73.860","JAI|Jaipur International|Jaipur|Rajasthan|India|Asia|26.824|75.812","LKO|Chaudhary Charan Singh Intl|Lucknow|Uttar Pradesh|India|Asia|26.761|80.889","ATQ|Sri Guru Ram Dass Jee Intl|Amritsar|Punjab|India|Asia|31.710|74.797","TRV|Thiruvananthapuram International|Thiruvananthapuram|Kerala|India|Asia|8.482|76.920","CCJ|Calicut International|Kozhikode|Kerala|India|Asia|11.137|75.955","GAU|Lokpriya Gopinath Bordoloi Intl|Guwahati|Assam|India|Asia|26.106|91.586","IXC|Shaheed Bhagat Singh Intl|Chandigarh|Chandigarh|India|Asia|30.674|76.788","VNS|Lal Bahadur Shastri Intl|Varanasi|Uttar Pradesh|India|Asia|25.452|82.859","SXR|Sheikh ul-Alam International|Srinagar|Jammu and Kashmir|India|Asia|33.987|74.774","IXB|Bagdogra|Siliguri|West Bengal|India|Asia|26.681|88.329","PAT|Jay Prakash Narayan|Patna|Bihar|India|Asia|25.591|85.088","BBI|Biju Patnaik International|Bhubaneswar|Odisha|India|Asia|20.244|85.818","NAG|Dr. Babasaheb Ambedkar Intl|Nagpur|Maharashtra|India|Asia|21.092|79.047","IDR|Devi Ahilyabai Holkar|Indore|Madhya Pradesh|India|Asia|22.722|75.801","CJB|Coimbatore International|Coimbatore|Tamil Nadu|India|Asia|11.029|77.043","TRZ|Tiruchirappalli International|Tiruchirappalli|Tamil Nadu|India|Asia|10.765|78.710","IXM|Madurai|Madurai|Tamil Nadu|India|Asia|9.835|78.093","VTZ|Visakhapatnam|Visakhapatnam|Andhra Pradesh|India|Asia|17.721|83.225","IXE|Mangaluru International|Mangaluru|Karnataka|India|Asia|12.961|74.890","UDR|Maharana Pratap|Udaipur|Rajasthan|India|Asia|24.618|73.896","CMB|Bandaranaike International|Colombo|Western|Sri Lanka|Asia|7.181|79.884","MLE|Velana International|Male|Kaafu|Maldives|Asia|4.192|73.529","KTM|Tribhuvan International|Kathmandu|Bagmati|Nepal|Asia|27.697|85.359","PKR|Pokhara International|Pokhara|Gandaki|Nepal|Asia|28.190|84.015","DAC|Hazrat Shahjalal International|Dhaka|Dhaka|Bangladesh|Asia|23.843|90.398","CGP|Shah Amanat International|Chattogram|Chattogram|Bangladesh|Asia|22.250|91.813","ZYL|Osmani International|Sylhet|Sylhet|Bangladesh|Asia|24.963|91.867","KHI|Jinnah International|Karachi|Sindh|Pakistan|Asia|24.907|67.161","LHE|Allama Iqbal International|Lahore|Punjab|Pakistan|Asia|31.522|74.404","ISB|Islamabad International|Islamabad|Islamabad|Pakistan|Asia|33.560|72.853","PEW|Bacha Khan International|Peshawar|Khyber Pakhtunkhwa|Pakistan|Asia|33.994|71.515","MUX|Multan International|Multan|Punjab|Pakistan|Asia|30.203|71.419","SKT|Sialkot International|Sialkot|Punjab|Pakistan|Asia|32.536|74.364","PBH|Paro International|Paro|Paro|Bhutan|Asia|27.403|89.425","DXB|Dubai International|Dubai|Dubai|UAE|Asia|25.253|55.364","DWC|Al Maktoum International|Dubai|Dubai|UAE|Asia|24.896|55.161","AUH|Zayed International|Abu Dhabi|Abu Dhabi|UAE|Asia|24.433|54.651","SHJ|Sharjah International|Sharjah|Sharjah|UAE|Asia|25.329|55.517","DOH|Hamad International|Doha|Ad Dawhah|Qatar|Asia|25.273|51.608","RUH|King Khalid International|Riyadh|Riyadh|Saudi Arabia|Asia|24.958|46.699","JED|King Abdulaziz International|Jeddah|Makkah|Saudi Arabia|Asia|21.680|39.157","MED|Prince Mohammad bin Abdulaziz|Madinah|Al Madinah|Saudi Arabia|Asia|24.553|39.705","DMM|King Fahd International|Dammam|Eastern|Saudi Arabia|Asia|26.471|49.798","TIF|Taif International|Taif|Makkah|Saudi Arabia|Asia|21.483|40.544","AHB|Abha International|Abha|Asir|Saudi Arabia|Asia|18.240|42.657","KWI|Kuwait International|Kuwait City|Farwaniya|Kuwait|Asia|29.227|47.969","BAH|Bahrain International|Manama|Muharraq|Bahrain|Asia|26.271|50.634","MCT|Muscat International|Muscat|Muscat|Oman|Asia|23.593|58.284","SLL|Salalah|Salalah|Dhofar|Oman|Asia|17.039|54.091","AMM|Queen Alia International|Amman|Amman|Jordan|Asia|31.723|35.993","AQJ|King Hussein International|Aqaba|Aqaba|Jordan|Asia|29.612|35.018","BEY|Rafic Hariri International|Beirut|Mount Lebanon|Lebanon|Asia|33.821|35.488","BGW|Baghdad International|Baghdad|Baghdad|Iraq|Asia|33.263|44.235","EBL|Erbil International|Erbil|Kurdistan|Iraq|Asia|36.238|43.963","IKA|Imam Khomeini International|Tehran|Tehran|Iran|Asia|35.416|51.152","MHD|Mashhad International|Mashhad|Razavi Khorasan|Iran|Asia|36.235|59.641","SYZ|Shiraz International|Shiraz|Fars|Iran|Asia|29.539|52.590","IST|Istanbul Airport|Istanbul|Istanbul|Turkey|Europe|41.275|28.752","SAW|Sabiha Gokcen International|Istanbul|Istanbul|Turkey|Asia|40.899|29.309","ESB|Esenboga International|Ankara|Ankara|Turkey|Asia|40.128|32.995","AYT|Antalya|Antalya|Antalya|Turkey|Asia|36.899|30.800","ADB|Adnan Menderes|Izmir|Izmir|Turkey|Asia|38.292|27.157","DLM|Dalaman|Dalaman|Mugla|Turkey|Asia|36.713|28.793","BJV|Milas-Bodrum|Bodrum|Mugla|Turkey|Asia|37.251|27.664","ASR|Erkilet International|Kayseri|Kayseri|Turkey|Asia|38.770|35.495","NAV|Nevsehir Kapadokya|Cappadocia|Nevsehir|Turkey|Asia|38.772|34.535","TZX|Trabzon|Trabzon|Trabzon|Turkey|Asia|40.995|39.790","GYD|Heydar Aliyev International|Baku|Baku|Azerbaijan|Asia|40.468|50.047","TBS|Tbilisi International|Tbilisi|Tbilisi|Georgia|Asia|41.669|44.955","EVN|Zvartnots International|Yerevan|Armavir|Armenia|Asia|40.147|44.396","ALA|Almaty International|Almaty|Almaty|Kazakhstan|Asia|43.352|77.040","NQZ|Nursultan Nazarbayev Intl|Astana|Astana|Kazakhstan|Asia|51.022|71.467","TAS|Islam Karimov Tashkent Intl|Tashkent|Tashkent|Uzbekistan|Asia|41.258|69.281","SKD|Samarkand International|Samarkand|Samarkand|Uzbekistan|Asia|39.700|66.984","FRU|Manas International|Bishkek|Chuy|Kyrgyzstan|Asia|43.061|74.478","DYU|Dushanbe International|Dushanbe|Dushanbe|Tajikistan|Asia|38.543|68.825","LHR|London Heathrow|London|Greater London|United Kingdom|Europe|51.470|-0.454","LGW|London Gatwick|London|West Sussex|United Kingdom|Europe|51.148|-0.190","STN|London Stansted|London|Essex|United Kingdom|Europe|51.885|0.235","LTN|London Luton|London|Bedfordshire|United Kingdom|Europe|51.875|-0.368","LCY|London City|London|Greater London|United Kingdom|Europe|51.505|0.055","MAN|Manchester|Manchester|Greater Manchester|United Kingdom|Europe|53.354|-2.275","EDI|Edinburgh|Edinburgh|Scotland|United Kingdom|Europe|55.950|-3.373","GLA|Glasgow|Glasgow|Scotland|United Kingdom|Europe|55.872|-4.433","BHX|Birmingham|Birmingham|West Midlands|United Kingdom|Europe|52.454|-1.748","BRS|Bristol|Bristol|Somerset|United Kingdom|Europe|51.383|-2.719","NCL|Newcastle International|Newcastle|Tyne and Wear|United Kingdom|Europe|55.038|-1.692","LPL|Liverpool John Lennon|Liverpool|Merseyside|United Kingdom|Europe|53.334|-2.850","BFS|Belfast International|Belfast|Northern Ireland|United Kingdom|Europe|54.657|-6.216","ABZ|Aberdeen International|Aberdeen|Scotland|United Kingdom|Europe|57.202|-2.198","LBA|Leeds Bradford|Leeds|West Yorkshire|United Kingdom|Europe|53.866|-1.661","DUB|Dublin|Dublin|Leinster|Ireland|Europe|53.421|-6.270","ORK|Cork|Cork|Munster|Ireland|Europe|51.841|-8.491","SNN|Shannon|Shannon|Clare|Ireland|Europe|52.702|-8.925","CDG|Paris Charles de Gaulle|Paris|Ile-de-France|France|Europe|49.010|2.548","ORY|Paris Orly|Paris|Ile-de-France|France|Europe|48.723|2.379","NCE|Nice Cote d'Azur|Nice|Provence-Alpes-Cote d'Azur|France|Europe|43.658|7.216","LYS|Lyon-Saint Exupery|Lyon|Auvergne-Rhone-Alpes|France|Europe|45.726|5.081","MRS|Marseille Provence|Marseille|Provence-Alpes-Cote d'Azur|France|Europe|43.439|5.221","TLS|Toulouse-Blagnac|Toulouse|Occitanie|France|Europe|43.629|1.364","BOD|Bordeaux-Merignac|Bordeaux|Nouvelle-Aquitaine|France|Europe|44.828|-0.716","NTE|Nantes Atlantique|Nantes|Pays de la Loire|France|Europe|47.153|-1.611","BSL|EuroAirport Basel-Mulhouse|Basel|Grand Est|France|Europe|47.590|7.530","SXB|Strasbourg|Strasbourg|Grand Est|France|Europe|48.538|7.628","LIL|Lille|Lille|Hauts-de-France|France|Europe|50.562|3.089","AMS|Amsterdam Schiphol|Amsterdam|North Holland|Netherlands|Europe|52.309|4.764","EIN|Eindhoven|Eindhoven|North Brabant|Netherlands|Europe|51.450|5.375","RTM|Rotterdam The Hague|Rotterdam|South Holland|Netherlands|Europe|51.957|4.437","BRU|Brussels|Brussels|Flemish Brabant|Belgium|Europe|50.901|4.484","CRL|Brussels South Charleroi|Charleroi|Wallonia|Belgium|Europe|50.459|4.454","LUX|Luxembourg Findel|Luxembourg|Luxembourg|Luxembourg|Europe|49.623|6.204","FRA|Frankfurt|Frankfurt|Hesse|Germany|Europe|50.033|8.571","MUC|Munich|Munich|Bavaria|Germany|Europe|48.354|11.786","BER|Berlin Brandenburg|Berlin|Brandenburg|Germany|Europe|52.367|13.503","DUS|Dusseldorf|Dusseldorf|North Rhine-Westphalia|Germany|Europe|51.289|6.767","HAM|Hamburg|Hamburg|Hamburg|Germany|Europe|53.630|9.988","CGN|Cologne Bonn|Cologne|North Rhine-Westphalia|Germany|Europe|50.866|7.143","STR|Stuttgart|Stuttgart|Baden-Wurttemberg|Germany|Europe|48.690|9.222","HAJ|Hannover|Hannover|Lower Saxony|Germany|Europe|52.461|9.685","NUE|Nuremberg|Nuremberg|Bavaria|Germany|Europe|49.499|11.067","LEJ|Leipzig/Halle|Leipzig|Saxony|Germany|Europe|51.432|12.242","DRS|Dresden|Dresden|Saxony|Germany|Europe|51.133|13.767","BRE|Bremen|Bremen|Bremen|Germany|Europe|53.047|8.787","DTM|Dortmund|Dortmund|North Rhine-Westphalia|Germany|Europe|51.518|7.612","ZRH|Zurich|Zurich|Zurich|Switzerland|Europe|47.465|8.549","GVA|Geneva|Geneva|Geneva|Switzerland|Europe|46.238|6.109","BRN|Bern|Bern|Bern|Switzerland|Europe|46.914|7.497","VIE|Vienna International|Vienna|Lower Austria|Austria|Europe|48.110|16.570","SZG|Salzburg|Salzburg|Salzburg|Austria|Europe|47.793|13.004","INN|Innsbruck|Innsbruck|Tyrol|Austria|Europe|47.260|11.344","GRZ|Graz|Graz|Styria|Austria|Europe|46.991|15.440","FCO|Rome Fiumicino|Rome|Lazio|Italy|Europe|41.800|12.239","CIA|Rome Ciampino|Rome|Lazio|Italy|Europe|41.799|12.595","MXP|Milan Malpensa|Milan|Lombardy|Italy|Europe|45.631|8.728","LIN|Milan Linate|Milan|Lombardy|Italy|Europe|45.445|9.277","BGY|Milan Bergamo|Bergamo|Lombardy|Italy|Europe|45.674|9.704","VCE|Venice Marco Polo|Venice|Veneto|Italy|Europe|45.505|12.352","NAP|Naples International|Naples|Campania|Italy|Europe|40.886|14.291","BLQ|Bologna Guglielmo Marconi|Bologna|Emilia-Romagna|Italy|Europe|44.535|11.289","FLR|Florence Peretola|Florence|Tuscany|Italy|Europe|43.810|11.205","PSA|Pisa Galileo Galilei|Pisa|Tuscany|Italy|Europe|43.684|10.393","CTA|Catania-Fontanarossa|Catania|Sicily|Italy|Europe|37.467|15.066","PMO|Palermo Falcone-Borsellino|Palermo|Sicily|Italy|Europe|38.176|13.091","BRI|Bari Karol Wojtyla|Bari|Apulia|Italy|Europe|41.139|16.761","TRN|Turin|Turin|Piedmont|Italy|Europe|45.201|7.650","VRN|Verona Villafranca|Verona|Veneto|Italy|Europe|45.396|10.889","CAG|Cagliari Elmas|Cagliari|Sardinia|Italy|Europe|39.252|9.054","OLB|Olbia Costa Smeralda|Olbia|Sardinia|Italy|Europe|40.899|9.518","GOA|Genoa Cristoforo Colombo|Genoa|Liguria|Italy|Europe|44.413|8.838","MAD|Adolfo Suarez Madrid-Barajas|Madrid|Community of Madrid|Spain|Europe|40.494|-3.567","BCN|Barcelona-El Prat|Barcelona|Catalonia|Spain|Europe|41.297|2.079","PMI|Palma de Mallorca|Palma|Balearic Islands|Spain|Europe|39.552|2.739","AGP|Malaga-Costa del Sol|Malaga|Andalusia|Spain|Europe|36.675|-4.499","ALC|Alicante-Elche|Alicante|Valencian Community|Spain|Europe|38.282|-0.558","VLC|Valencia|Valencia|Valencian Community|Spain|Europe|39.489|-0.482","SVQ|Seville|Seville|Andalusia|Spain|Europe|37.418|-5.893","BIO|Bilbao|Bilbao|Basque Country|Spain|Europe|43.301|-2.911","IBZ|Ibiza|Ibiza|Balearic Islands|Spain|Europe|38.873|1.373","TFS|Tenerife South|Tenerife|Canary Islands|Spain|Europe|28.044|-16.573","LPA|Gran Canaria|Las Palmas|Canary Islands|Spain|Europe|27.932|-15.387","SCQ|Santiago de Compostela|Santiago|Galicia|Spain|Europe|42.896|-8.415","LIS|Lisbon Humberto Delgado|Lisbon|Lisbon|Portugal|Europe|38.781|-9.136","OPO|Porto Francisco Sa Carneiro|Porto|Porto|Portugal|Europe|41.248|-8.681","FAO|Faro|Faro|Algarve|Portugal|Europe|37.014|-7.966","FNC|Madeira Cristiano Ronaldo|Funchal|Madeira|Portugal|Europe|32.698|-16.774","PDL|Ponta Delgada|Sao Miguel|Azores|Portugal|Europe|37.741|-25.698","ATH|Athens International|Athens|Attica|Greece|Europe|37.936|23.945","SKG|Thessaloniki Macedonia|Thessaloniki|Central Macedonia|Greece|Europe|40.520|22.971","HER|Heraklion Nikos Kazantzakis|Heraklion|Crete|Greece|Europe|35.340|25.180","JTR|Santorini (Thira)|Santorini|South Aegean|Greece|Europe|36.399|25.479","JMK|Mykonos|Mykonos|South Aegean|Greece|Europe|37.435|25.348","RHO|Rhodes Diagoras|Rhodes|South Aegean|Greece|Europe|36.405|28.086","CFU|Corfu Ioannis Kapodistrias|Corfu|Ionian Islands|Greece|Europe|39.602|19.912","LCA|Larnaca International|Larnaca|Larnaca|Cyprus|Europe|34.875|33.625","MLA|Malta International|Valletta|Luqa|Malta|Europe|35.858|14.477","CPH|Copenhagen Kastrup|Copenhagen|Capital Region|Denmark|Europe|55.618|12.656","BLL|Billund|Billund|Southern Denmark|Denmark|Europe|55.740|9.152","ARN|Stockholm Arlanda|Stockholm|Stockholm|Sweden|Europe|59.652|17.919","GOT|Gothenburg Landvetter|Gothenburg|Vastra Gotaland|Sweden|Europe|57.663|12.280","MMX|Malmo|Malmo|Skane|Sweden|Europe|55.536|13.376","OSL|Oslo Gardermoen|Oslo|Viken|Norway|Europe|60.194|11.100","BGO|Bergen Flesland|Bergen|Vestland|Norway|Europe|60.293|5.218","TRD|Trondheim Vaernes|Trondheim|Trondelag|Norway|Europe|63.458|10.924","SVG|Stavanger Sola|Stavanger|Rogaland|Norway|Europe|58.877|5.638","TOS|Tromso Langnes|Tromso|Troms og Finnmark|Norway|Europe|69.683|18.919","HEL|Helsinki-Vantaa|Helsinki|Uusimaa|Finland|Europe|60.317|24.963","RVN|Rovaniemi|Rovaniemi|Lapland|Finland|Europe|66.565|25.830","KEF|Keflavik International|Reykjavik|Southern Peninsula|Iceland|Europe|63.985|-22.606","WAW|Warsaw Chopin|Warsaw|Masovian|Poland|Europe|52.166|20.967","KRK|Krakow John Paul II|Krakow|Lesser Poland|Poland|Europe|50.078|19.785","GDN|Gdansk Lech Walesa|Gdansk|Pomeranian|Poland|Europe|54.378|18.466","WRO|Wroclaw Copernicus|Wroclaw|Lower Silesian|Poland|Europe|51.103|16.886","POZ|Poznan-Lawica|Poznan|Greater Poland|Poland|Europe|52.421|16.826","KTW|Katowice|Katowice|Silesian|Poland|Europe|50.474|19.080","PRG|Vaclav Havel Prague|Prague|Prague|Czechia|Europe|50.101|14.260","BUD|Budapest Ferenc Liszt|Budapest|Budapest|Hungary|Europe|47.437|19.256","BTS|Bratislava|Bratislava|Bratislava|Slovakia|Europe|48.170|17.213","OTP|Henri Coanda International|Bucharest|Ilfov|Romania|Europe|44.571|26.085","CLJ|Cluj International|Cluj-Napoca|Cluj|Romania|Europe|46.785|23.686","SOF|Sofia|Sofia|Sofia|Bulgaria|Europe|42.695|23.406","VAR|Varna|Varna|Varna|Bulgaria|Europe|43.232|27.825","ZAG|Zagreb Franjo Tudman|Zagreb|Zagreb|Croatia|Europe|45.743|16.069","SPU|Split|Split|Split-Dalmatia|Croatia|Europe|43.539|16.298","DBV|Dubrovnik|Dubrovnik|Dubrovnik-Neretva|Croatia|Europe|42.561|18.268","LJU|Ljubljana Joze Pucnik|Ljubljana|Upper Carniola|Slovenia|Europe|46.224|14.458","BEG|Belgrade Nikola Tesla|Belgrade|Belgrade|Serbia|Europe|44.818|20.309","TIA|Tirana International|Tirana|Tirana|Albania|Europe|41.415|19.721","SKP|Skopje International|Skopje|Skopje|North Macedonia|Europe|41.962|21.621","SJJ|Sarajevo International|Sarajevo|Sarajevo|Bosnia|Europe|43.825|18.331","TGD|Podgorica|Podgorica|Podgorica|Montenegro|Europe|42.359|19.252","RIX|Riga International|Riga|Riga|Latvia|Europe|56.924|23.971","TLL|Tallinn Lennart Meri|Tallinn|Harju|Estonia|Europe|59.413|24.833","VNO|Vilnius International|Vilnius|Vilnius|Lithuania|Europe|54.634|25.286","SVO|Sheremetyevo International|Moscow|Moscow|Russia|Europe|55.973|37.415","DME|Domodedovo International|Moscow|Moscow|Russia|Europe|55.409|37.906","LED|Pulkovo|Saint Petersburg|Saint Petersburg|Russia|Europe|59.800|30.262","VVO|Vladivostok International|Vladivostok|Primorsky|Russia|Asia|43.399|132.148","JFK|John F. Kennedy International|New York|New York|United States|Americas|40.640|-73.779","EWR|Newark Liberty International|Newark|New Jersey|United States|Americas|40.693|-74.169","LGA|LaGuardia|New York|New York|United States|Americas|40.777|-73.873","LAX|Los Angeles International|Los Angeles|California|United States|Americas|33.943|-118.408","SFO|San Francisco International|San Francisco|California|United States|Americas|37.619|-122.375","SAN|San Diego International|San Diego|California|United States|Americas|32.734|-117.190","SJC|San Jose Mineta International|San Jose|California|United States|Americas|37.363|-121.929","OAK|Oakland International|Oakland|California|United States|Americas|37.721|-122.221","SMF|Sacramento International|Sacramento|California|United States|Americas|38.695|-121.591","SNA|John Wayne|Santa Ana|California|United States|Americas|33.676|-117.868","BUR|Hollywood Burbank|Burbank|California|United States|Americas|34.201|-118.359","SEA|Seattle-Tacoma International|Seattle|Washington|United States|Americas|47.449|-122.309","PDX|Portland International|Portland|Oregon|United States|Americas|45.589|-122.597","LAS|Harry Reid International|Las Vegas|Nevada|United States|Americas|36.080|-115.152","RNO|Reno-Tahoe International|Reno|Nevada|United States|Americas|39.499|-119.768","PHX|Phoenix Sky Harbor International|Phoenix|Arizona|United States|Americas|33.434|-112.012","TUS|Tucson International|Tucson|Arizona|United States|Americas|32.116|-110.941","DEN|Denver International|Denver|Colorado|United States|Americas|39.856|-104.674","SLC|Salt Lake City International|Salt Lake City|Utah|United States|Americas|40.788|-111.978","ABQ|Albuquerque International Sunport|Albuquerque|New Mexico|United States|Americas|35.040|-106.609","ORD|O'Hare International|Chicago|Illinois|United States|Americas|41.979|-87.905","MDW|Chicago Midway International|Chicago|Illinois|United States|Americas|41.786|-87.752","MSP|Minneapolis-Saint Paul Intl|Minneapolis|Minnesota|United States|Americas|44.882|-93.222","DTW|Detroit Metropolitan|Detroit|Michigan|United States|Americas|42.212|-83.353","STL|St. Louis Lambert International|St. Louis|Missouri|United States|Americas|38.749|-90.370","MCI|Kansas City International|Kansas City|Missouri|United States|Americas|39.298|-94.714","MKE|Milwaukee Mitchell International|Milwaukee|Wisconsin|United States|Americas|42.947|-87.897","IND|Indianapolis International|Indianapolis|Indiana|United States|Americas|39.717|-86.294","CLE|Cleveland Hopkins International|Cleveland|Ohio|United States|Americas|41.412|-81.850","CMH|John Glenn Columbus Intl|Columbus|Ohio|United States|Americas|39.998|-82.892","CVG|Cincinnati/Northern Kentucky Intl|Cincinnati|Kentucky|United States|Americas|39.049|-84.668","DFW|Dallas/Fort Worth International|Dallas|Texas|United States|Americas|32.897|-97.038","DAL|Dallas Love Field|Dallas|Texas|United States|Americas|32.847|-96.852","IAH|George Bush Intercontinental|Houston|Texas|United States|Americas|29.984|-95.341","HOU|William P. Hobby|Houston|Texas|United States|Americas|29.645|-95.279","AUS|Austin-Bergstrom International|Austin|Texas|United States|Americas|30.195|-97.670","SAT|San Antonio International|San Antonio|Texas|United States|Americas|29.534|-98.470","ELP|El Paso International|El Paso|Texas|United States|Americas|31.807|-106.378","ATL|Hartsfield-Jackson Atlanta Intl|Atlanta|Georgia|United States|Americas|33.637|-84.428","MIA|Miami International|Miami|Florida|United States|Americas|25.793|-80.291","FLL|Fort Lauderdale-Hollywood Intl|Fort Lauderdale|Florida|United States|Americas|26.073|-80.153","MCO|Orlando International|Orlando|Florida|United States|Americas|28.429|-81.309","TPA|Tampa International|Tampa|Florida|United States|Americas|27.976|-82.533","RSW|Southwest Florida International|Fort Myers|Florida|United States|Americas|26.536|-81.755","JAX|Jacksonville International|Jacksonville|Florida|United States|Americas|30.494|-81.688","PBI|Palm Beach International|West Palm Beach|Florida|United States|Americas|26.683|-80.096","CLT|Charlotte Douglas International|Charlotte|North Carolina|United States|Americas|35.214|-80.943","RDU|Raleigh-Durham International|Raleigh|North Carolina|United States|Americas|35.878|-78.787","BNA|Nashville International|Nashville|Tennessee|United States|Americas|36.124|-86.678","MEM|Memphis International|Memphis|Tennessee|United States|Americas|35.042|-89.977","MSY|Louis Armstrong New Orleans Intl|New Orleans|Louisiana|United States|Americas|29.993|-90.258","IAD|Washington Dulles International|Washington D.C.|Virginia|United States|Americas|38.944|-77.456","DCA|Ronald Reagan Washington National|Washington D.C.|Virginia|United States|Americas|38.852|-77.038","BWI|Baltimore/Washington International|Baltimore|Maryland|United States|Americas|39.175|-76.668","PHL|Philadelphia International|Philadelphia|Pennsylvania|United States|Americas|39.872|-75.241","PIT|Pittsburgh International|Pittsburgh|Pennsylvania|United States|Americas|40.492|-80.233","BOS|Boston Logan International|Boston|Massachusetts|United States|Americas|42.364|-71.005","BDL|Bradley International|Hartford|Connecticut|United States|Americas|41.939|-72.683","PVD|T. F. Green International|Providence|Rhode Island|United States|Americas|41.724|-71.428","BUF|Buffalo Niagara International|Buffalo|New York|United States|Americas|42.941|-78.732","HNL|Daniel K. Inouye International|Honolulu|Hawaii|United States|Americas|21.319|-157.923","OGG|Kahului|Maui|Hawaii|United States|Americas|20.899|-156.430","KOA|Ellison Onizuka Kona Intl|Kona|Hawaii|United States|Americas|19.739|-156.046","LIH|Lihue|Kauai|Hawaii|United States|Americas|21.976|-159.339","ANC|Ted Stevens Anchorage Intl|Anchorage|Alaska|United States|Americas|61.174|-149.996","FAI|Fairbanks International|Fairbanks|Alaska|United States|Americas|64.815|-147.856","OMA|Eppley Airfield|Omaha|Nebraska|United States|Americas|41.303|-95.894","OKC|Will Rogers World|Oklahoma City|Oklahoma|United States|Americas|35.393|-97.601","TUL|Tulsa International|Tulsa|Oklahoma|United States|Americas|36.198|-95.888","BOI|Boise|Boise|Idaho|United States|Americas|43.564|-116.223","SDF|Louisville Muhammad Ali Intl|Louisville|Kentucky|United States|Americas|38.174|-85.736","CHS|Charleston International|Charleston|South Carolina|United States|Americas|32.899|-80.040","SAV|Savannah/Hilton Head Intl|Savannah|Georgia|United States|Americas|32.128|-81.202","RIC|Richmond International|Richmond|Virginia|United States|Americas|37.505|-77.320","ORF|Norfolk International|Norfolk|Virginia|United States|Americas|36.895|-76.201","SJU|Luis Munoz Marin International|San Juan|Puerto Rico|United States|Americas|18.439|-66.002","YYZ|Toronto Pearson International|Toronto|Ontario|Canada|Americas|43.677|-79.631","YTZ|Billy Bishop Toronto City|Toronto|Ontario|Canada|Americas|43.627|-79.396","YVR|Vancouver International|Vancouver|British Columbia|Canada|Americas|49.194|-123.184","YUL|Montreal-Trudeau International|Montreal|Quebec|Canada|Americas|45.471|-73.741","YYC|Calgary International|Calgary|Alberta|Canada|Americas|51.114|-114.020","YEG|Edmonton International|Edmonton|Alberta|Canada|Americas|53.310|-113.580","YOW|Ottawa Macdonald-Cartier Intl|Ottawa|Ontario|Canada|Americas|45.322|-75.669","YWG|Winnipeg James Armstrong Richardson|Winnipeg|Manitoba|Canada|Americas|49.910|-97.240","YHZ|Halifax Stanfield International|Halifax|Nova Scotia|Canada|Americas|44.881|-63.509","YQB|Quebec City Jean Lesage Intl|Quebec City|Quebec|Canada|Americas|46.791|-71.393","YYJ|Victoria International|Victoria|British Columbia|Canada|Americas|48.647|-123.426","YLW|Kelowna International|Kelowna|British Columbia|Canada|Americas|49.956|-119.378","YQR|Regina International|Regina|Saskatchewan|Canada|Americas|50.432|-104.666","YXE|Saskatoon John G. Diefenbaker|Saskatoon|Saskatchewan|Canada|Americas|52.171|-106.700","YYT|St. John's International|St. John's|Newfoundland|Canada|Americas|47.619|-52.752","MEX|Benito Juarez International|Mexico City|CDMX|Mexico|Americas|19.436|-99.072","NLU|Felipe Angeles International|Mexico City|Mexico State|Mexico|Americas|19.757|-99.016","CUN|Cancun International|Cancun|Quintana Roo|Mexico|Americas|21.037|-86.877","GDL|Miguel Hidalgo y Costilla Intl|Guadalajara|Jalisco|Mexico|Americas|20.522|-103.311","MTY|Monterrey International|Monterrey|Nuevo Leon|Mexico|Americas|25.779|-100.107","TIJ|Tijuana International|Tijuana|Baja California|Mexico|Americas|32.541|-116.970","SJD|Los Cabos International|San Jose del Cabo|Baja California Sur|Mexico|Americas|23.152|-109.721","PVR|Licenciado Gustavo Diaz Ordaz|Puerto Vallarta|Jalisco|Mexico|Americas|20.680|-105.254","MID|Merida International|Merida|Yucatan|Mexico|Americas|20.937|-89.658","OAX|Oaxaca International|Oaxaca|Oaxaca|Mexico|Americas|17.000|-96.727","HAV|Jose Marti International|Havana|Havana|Cuba|Americas|22.989|-82.409","PUJ|Punta Cana International|Punta Cana|La Altagracia|Dominican Republic|Americas|18.567|-68.363","SDQ|Las Americas International|Santo Domingo|Santo Domingo|Dominican Republic|Americas|18.430|-69.669","MBJ|Sangster International|Montego Bay|St. James|Jamaica|Americas|18.504|-77.913","KIN|Norman Manley International|Kingston|St. Andrew|Jamaica|Americas|17.936|-76.787","NAS|Lynden Pindling International|Nassau|New Providence|Bahamas|Americas|25.039|-77.466","AUA|Queen Beatrix International|Oranjestad|Aruba|Aruba|Americas|12.501|-70.015","SXM|Princess Juliana International|Philipsburg|Sint Maarten|Sint Maarten|Americas|18.041|-63.109","BGI|Grantley Adams International|Bridgetown|Christ Church|Barbados|Americas|13.075|-59.492","PTY|Tocumen International|Panama City|Panama|Panama|Americas|9.071|-79.383","SJO|Juan Santamaria International|San Jose|Alajuela|Costa Rica|Americas|9.994|-84.209","SAL|El Salvador International|San Salvador|La Paz|El Salvador|Americas|13.441|-89.056","GUA|La Aurora International|Guatemala City|Guatemala|Guatemala|Americas|14.583|-90.528","BZE|Philip S. W. Goldson Intl|Belize City|Belize|Belize|Americas|17.539|-88.308","GRU|Sao Paulo-Guarulhos Intl|Sao Paulo|Sao Paulo|Brazil|Americas|-23.436|-46.473","CGH|Sao Paulo-Congonhas|Sao Paulo|Sao Paulo|Brazil|Americas|-23.626|-46.656","VCP|Viracopos International|Campinas|Sao Paulo|Brazil|Americas|-23.007|-47.135","GIG|Rio de Janeiro-Galeao Intl|Rio de Janeiro|Rio de Janeiro|Brazil|Americas|-22.810|-43.251","SDU|Santos Dumont|Rio de Janeiro|Rio de Janeiro|Brazil|Americas|-22.910|-43.163","BSB|Brasilia International|Brasilia|Distrito Federal|Brazil|Americas|-15.871|-47.919","CNF|Belo Horizonte Confins Intl|Belo Horizonte|Minas Gerais|Brazil|Americas|-19.624|-43.972","SSA|Salvador International|Salvador|Bahia|Brazil|Americas|-12.909|-38.322","REC|Recife/Guararapes International|Recife|Pernambuco|Brazil|Americas|-8.127|-34.924","FOR|Fortaleza International|Fortaleza|Ceara|Brazil|Americas|-3.776|-38.533","POA|Salgado Filho International|Porto Alegre|Rio Grande do Sul|Brazil|Americas|-29.994|-51.171","CWB|Afonso Pena International|Curitiba|Parana|Brazil|Americas|-25.529|-49.176","FLN|Hercilio Luz International|Florianopolis|Santa Catarina|Brazil|Americas|-27.670|-48.553","MAO|Eduardo Gomes International|Manaus|Amazonas|Brazil|Americas|-3.039|-60.050","BEL|Val de Cans International|Belem|Para|Brazil|Americas|-1.379|-48.476","IGU|Foz do Iguacu International|Foz do Iguacu|Parana|Brazil|Americas|-25.600|-54.485","EZE|Ministro Pistarini (Ezeiza)|Buenos Aires|Buenos Aires|Argentina|Americas|-34.822|-58.536","AEP|Aeroparque Jorge Newbery|Buenos Aires|Buenos Aires|Argentina|Americas|-34.559|-58.416","COR|Ingeniero Aeronautico A. Taravella|Cordoba|Cordoba|Argentina|Americas|-31.324|-64.208","MDZ|Governor Francisco Gabrielli|Mendoza|Mendoza|Argentina|Americas|-32.832|-68.793","BRC|San Carlos de Bariloche|Bariloche|Rio Negro|Argentina|Americas|-41.151|-71.157","USH|Malvinas Argentinas Intl|Ushuaia|Tierra del Fuego|Argentina|Americas|-54.843|-68.296","IGR|Cataratas del Iguazu Intl|Puerto Iguazu|Misiones|Argentina|Americas|-25.737|-54.473","SCL|Arturo Merino Benitez Intl|Santiago|Santiago Metropolitan|Chile|Americas|-33.393|-70.786","PUQ|Presidente Carlos Ibanez del Campo|Punta Arenas|Magallanes|Chile|Americas|-53.003|-70.855","IPC|Mataveri International|Easter Island|Valparaiso|Chile|Oceania|-27.165|-109.422","CJC|El Loa|Calama|Antofagasta|Chile|Americas|-22.498|-68.904","BOG|El Dorado International|Bogota|Cundinamarca|Colombia|Americas|4.702|-74.147","MDE|Jose Maria Cordova International|Medellin|Antioquia|Colombia|Americas|6.165|-75.423","CTG|Rafael Nunez International|Cartagena|Bolivar|Colombia|Americas|10.442|-75.513","CLO|Alfonso Bonilla Aragon Intl|Cali|Valle del Cauca|Colombia|Americas|3.543|-76.382","LIM|Jorge Chavez International|Lima|Callao|Peru|Americas|-12.022|-77.114","CUZ|Alejandro Velasco Astete Intl|Cusco|Cusco|Peru|Americas|-13.536|-71.939","AQP|Rodriguez Ballon International|Arequipa|Arequipa|Peru|Americas|-16.341|-71.583","UIO|Mariscal Sucre International|Quito|Pichincha|Ecuador|Americas|-0.129|-78.358","GYE|Jose Joaquin de Olmedo Intl|Guayaquil|Guayas|Ecuador|Americas|-2.157|-79.884","GPS|Seymour (Baltra)|Galapagos|Galapagos|Ecuador|Americas|-0.454|-90.266","MVD|Carrasco International|Montevideo|Canelones|Uruguay|Americas|-34.838|-56.031","ASU|Silvio Pettirossi International|Asuncion|Central|Paraguay|Americas|-25.240|-57.520","VVI|Viru Viru International|Santa Cruz|Santa Cruz|Bolivia|Americas|-17.645|-63.135","LPB|El Alto International|La Paz|La Paz|Bolivia|Americas|-16.513|-68.192","CCS|Simon Bolivar International|Caracas|La Guaira|Venezuela|Americas|10.601|-66.991","SYD|Sydney Kingsford Smith|Sydney|New South Wales|Australia|Oceania|-33.946|151.177","MEL|Melbourne Tullamarine|Melbourne|Victoria|Australia|Oceania|-37.673|144.843","BNE|Brisbane|Brisbane|Queensland|Australia|Oceania|-27.384|153.118","PER|Perth|Perth|Western Australia|Australia|Oceania|-31.940|115.967","ADL|Adelaide|Adelaide|South Australia|Australia|Oceania|-34.945|138.531","OOL|Gold Coast|Gold Coast|Queensland|Australia|Oceania|-28.164|153.505","CNS|Cairns|Cairns|Queensland|Australia|Oceania|-16.886|145.755","CBR|Canberra|Canberra|ACT|Australia|Oceania|-35.307|149.195","HBA|Hobart|Hobart|Tasmania|Australia|Oceania|-42.836|147.510","DRW|Darwin International|Darwin|Northern Territory|Australia|Oceania|-12.415|130.877","TSV|Townsville|Townsville|Queensland|Australia|Oceania|-19.253|146.765","AYQ|Ayers Rock (Uluru)|Yulara|Northern Territory|Australia|Oceania|-25.186|130.976","AKL|Auckland|Auckland|Auckland|New Zealand|Oceania|-37.008|174.785","WLG|Wellington International|Wellington|Wellington|New Zealand|Oceania|-41.327|174.805","CHC|Christchurch International|Christchurch|Canterbury|New Zealand|Oceania|-43.489|172.532","ZQN|Queenstown|Queenstown|Otago|New Zealand|Oceania|-45.021|168.739","ROT|Rotorua|Rotorua|Bay of Plenty|New Zealand|Oceania|-38.109|176.317","NAN|Nadi International|Nadi|Western|Fiji|Oceania|-17.755|177.443","PPT|Faa'a International|Papeete|Tahiti|French Polynesia|Oceania|-17.554|-149.607","BOB|Bora Bora (Motu Mute)|Bora Bora|Leeward Islands|French Polynesia|Oceania|-16.444|-151.751","POM|Jacksons International|Port Moresby|National Capital|Papua New Guinea|Oceania|-9.443|147.220","NOU|La Tontouta International|Noumea|South Province|New Caledonia|Oceania|-22.015|166.213","APW|Faleolo International|Apia|Upolu|Samoa|Oceania|-13.830|-172.008","GUM|Antonio B. Won Pat Intl|Hagåtña|Guam|Guam|Oceania|13.483|144.796","SPN|Saipan International|Saipan|Northern Mariana|Northern Mariana Islands|Oceania|15.119|145.729","CAI|Cairo International|Cairo|Cairo|Egypt|Africa|30.122|31.406","HRG|Hurghada International|Hurghada|Red Sea|Egypt|Africa|27.178|33.799","SSH|Sharm El Sheikh International|Sharm El Sheikh|South Sinai|Egypt|Africa|27.977|34.395","LXR|Luxor International|Luxor|Luxor|Egypt|Africa|25.671|32.707","SPX|Sphinx International|Giza|Giza|Egypt|Africa|30.110|30.896","CMN|Mohammed V International|Casablanca|Casablanca-Settat|Morocco|Africa|33.367|-7.590","RAK|Marrakech Menara|Marrakech|Marrakech-Safi|Morocco|Africa|31.607|-8.036","TNG|Tangier Ibn Battouta|Tangier|Tanger-Tetouan|Morocco|Africa|35.727|-5.917","FEZ|Fes-Saiss|Fes|Fes-Meknes|Morocco|Africa|33.927|-4.978","AGA|Agadir-Al Massira|Agadir|Souss-Massa|Morocco|Africa|30.325|-9.413","TUN|Tunis-Carthage International|Tunis|Tunis|Tunisia|Africa|36.851|10.227","ALG|Houari Boumediene|Algiers|Algiers|Algeria|Africa|36.691|3.215","JNB|O. R. Tambo International|Johannesburg|Gauteng|South Africa|Africa|-26.139|28.246","CPT|Cape Town International|Cape Town|Western Cape|South Africa|Africa|-33.965|18.602","DUR|King Shaka International|Durban|KwaZulu-Natal|South Africa|Africa|-29.614|31.120","NBO|Jomo Kenyatta International|Nairobi|Nairobi|Kenya|Africa|-1.319|36.928","MBA|Moi International|Mombasa|Mombasa|Kenya|Africa|-4.035|39.594","ADD|Bole International|Addis Ababa|Addis Ababa|Ethiopia|Africa|8.978|38.799","DAR|Julius Nyerere International|Dar es Salaam|Dar es Salaam|Tanzania|Africa|-6.878|39.203","ZNZ|Abeid Amani Karume Intl|Zanzibar|Zanzibar|Tanzania|Africa|-6.222|39.225","JRO|Kilimanjaro International|Arusha|Kilimanjaro|Tanzania|Africa|-3.429|37.075","EBB|Entebbe International|Entebbe|Central|Uganda|Africa|0.042|32.444","KGL|Kigali International|Kigali|Kigali|Rwanda|Africa|-1.969|30.140","LOS|Murtala Muhammed International|Lagos|Lagos|Nigeria|Africa|6.577|3.321","ABV|Nnamdi Azikiwe International|Abuja|FCT|Nigeria|Africa|9.007|7.263","ACC|Kotoka International|Accra|Greater Accra|Ghana|Africa|5.605|-0.167","DSS|Blaise Diagne International|Dakar|Thies|Senegal|Africa|14.670|-17.073","ABJ|Felix Houphouet-Boigny Intl|Abidjan|Lagunes|Cote d'Ivoire|Africa|5.261|-3.926","MRU|Sir Seewoosagur Ramgoolam Intl|Port Louis|Grand Port|Mauritius|Africa|-20.430|57.684","SEZ|Seychelles International|Mahe|Mahe|Seychelles|Africa|-4.674|55.522","TNR|Ivato International|Antananarivo|Analamanga|Madagascar|Africa|-18.797|47.479","WDH|Hosea Kutako International|Windhoek|Khomas|Namibia|Africa|-22.480|17.471","VFA|Victoria Falls|Victoria Falls|Matabeleland North|Zimbabwe|Africa|-18.096|25.839","GBE|Sir Seretse Khama Intl|Gaborone|South-East|Botswana|Africa|-24.555|25.918","LUN|Kenneth Kaunda International|Lusaka|Lusaka|Zambia|Africa|-15.331|28.453","MPM|Maputo International|Maputo|Maputo|Mozambique|Africa|-25.921|32.573","LAD|Quatro de Fevereiro|Luanda|Luanda|Angola|Africa|-8.858|13.231","KRT|Khartoum International|Khartoum|Khartoum|Sudan|Africa|15.589|32.553","GRR|Gerald R. Ford International|Grand Rapids|Michigan|United States|Americas|42.881|-85.523","FNT|Bishop International|Flint|Michigan|United States|Americas|42.965|-83.744","LAN|Capital Region International|Lansing|Michigan|United States|Americas|42.779|-84.587","TVC|Cherry Capital|Traverse City|Michigan|United States|Americas|44.741|-85.582","DAY|Dayton International|Dayton|Ohio|United States|Americas|39.902|-84.219","CAK|Akron-Canton|Akron|Ohio|United States|Americas|40.916|-81.442","ROC|Frederick Douglass Greater Rochester|Rochester|New York|United States|Americas|43.119|-77.672","SYR|Syracuse Hancock International|Syracuse|New York|United States|Americas|43.111|-76.106","ALB|Albany International|Albany|New York|United States|Americas|42.748|-73.802","HPN|Westchester County|White Plains|New York|United States|Americas|41.067|-73.708","ISP|Long Island MacArthur|Islip|New York|United States|Americas|40.795|-73.100","PWM|Portland International Jetport|Portland|Maine|United States|Americas|43.646|-70.309","BGR|Bangor International|Bangor|Maine|United States|Americas|44.807|-68.828","BTV|Patrick Leahy Burlington Intl|Burlington|Vermont|United States|Americas|44.472|-73.153","MHT|Manchester-Boston Regional|Manchester|New Hampshire|United States|Americas|42.933|-71.436","ORH|Worcester Regional|Worcester|Massachusetts|United States|Americas|42.267|-71.876","MDT|Harrisburg International|Harrisburg|Pennsylvania|United States|Americas|40.194|-76.763","ABE|Lehigh Valley International|Allentown|Pennsylvania|United States|Americas|40.652|-75.441","AVP|Wilkes-Barre/Scranton Intl|Scranton|Pennsylvania|United States|Americas|41.339|-75.723","GSO|Piedmont Triad International|Greensboro|North Carolina|United States|Americas|36.098|-79.937","ILM|Wilmington International|Wilmington|North Carolina|United States|Americas|34.271|-77.903","AVL|Asheville Regional|Asheville|North Carolina|United States|Americas|35.436|-82.542","GSP|Greenville-Spartanburg Intl|Greenville|South Carolina|United States|Americas|34.896|-82.219","MYR|Myrtle Beach International|Myrtle Beach|South Carolina|United States|Americas|33.680|-78.928","CAE|Columbia Metropolitan|Columbia|South Carolina|United States|Americas|33.939|-81.120","TYS|McGhee Tyson|Knoxville|Tennessee|United States|Americas|35.811|-83.994","CHA|Chattanooga Metropolitan|Chattanooga|Tennessee|United States|Americas|35.035|-85.204","LEX|Blue Grass|Lexington|Kentucky|United States|Americas|38.036|-84.606","BHM|Birmingham-Shuttlesworth Intl|Birmingham|Alabama|United States|Americas|33.563|-86.754","HSV|Huntsville International|Huntsville|Alabama|United States|Americas|34.637|-86.775","MOB|Mobile Regional|Mobile|Alabama|United States|Americas|30.691|-88.243","JAN|Jackson-Medgar Wiley Evers|Jackson|Mississippi|United States|Americas|32.311|-90.076","BTR|Baton Rouge Metropolitan|Baton Rouge|Louisiana|United States|Americas|30.533|-91.150","SHV|Shreveport Regional|Shreveport|Louisiana|United States|Americas|32.447|-93.826","LFT|Lafayette Regional|Lafayette|Louisiana|United States|Americas|30.205|-91.988","LIT|Bill and Hillary Clinton National|Little Rock|Arkansas|United States|Americas|34.729|-92.224","XNA|Northwest Arkansas National|Bentonville|Arkansas|United States|Americas|36.282|-94.307","DSM|Des Moines International|Des Moines|Iowa|United States|Americas|41.534|-93.663","CID|Eastern Iowa|Cedar Rapids|Iowa|United States|Americas|41.885|-91.711","MSN|Dane County Regional|Madison|Wisconsin|United States|Americas|43.140|-89.338","GRB|Green Bay Austin Straubel Intl|Green Bay|Wisconsin|United States|Americas|44.485|-88.130","ICT|Wichita Dwight D. Eisenhower|Wichita|Kansas|United States|Americas|37.650|-97.433","SGF|Springfield-Branson National|Springfield|Missouri|United States|Americas|37.246|-93.389","FSD|Sioux Falls Regional|Sioux Falls|South Dakota|United States|Americas|43.582|-96.742","RAP|Rapid City Regional|Rapid City|South Dakota|United States|Americas|44.045|-103.057","FAR|Hector International|Fargo|North Dakota|United States|Americas|46.921|-96.816","BIS|Bismarck Municipal|Bismarck|North Dakota|United States|Americas|46.773|-100.747","BIL|Billings Logan International|Billings|Montana|United States|Americas|45.808|-108.543","BZN|Bozeman Yellowstone Intl|Bozeman|Montana|United States|Americas|45.778|-111.153","MSO|Missoula Montana|Missoula|Montana|United States|Americas|46.916|-114.091","JAC|Jackson Hole|Jackson|Wyoming|United States|Americas|43.607|-110.738","CYS|Cheyenne Regional|Cheyenne|Wyoming|United States|Americas|41.156|-104.812","COS|Colorado Springs|Colorado Springs|Colorado|United States|Americas|38.806|-104.701","ASE|Aspen/Pitkin County|Aspen|Colorado|United States|Americas|39.223|-106.869","EGE|Eagle County Regional|Vail|Colorado|United States|Americas|39.643|-106.918","HDN|Yampa Valley|Steamboat Springs|Colorado|United States|Americas|40.481|-107.218","GJT|Grand Junction Regional|Grand Junction|Colorado|United States|Americas|39.122|-108.527","SAF|Santa Fe Regional|Santa Fe|New Mexico|United States|Americas|35.617|-106.089","FLG|Flagstaff Pulliam|Flagstaff|Arizona|United States|Americas|35.139|-111.671","GEG|Spokane International|Spokane|Washington|United States|Americas|47.620|-117.534","BLI|Bellingham International|Bellingham|Washington|United States|Americas|48.793|-122.537","EUG|Eugene|Eugene|Oregon|United States|Americas|44.125|-123.212","MFR|Rogue Valley International-Medford|Medford|Oregon|United States|Americas|42.374|-122.874","RDM|Roberts Field|Redmond|Oregon|United States|Americas|44.254|-121.150","FAT|Fresno Yosemite International|Fresno|California|United States|Americas|36.776|-119.718","SBA|Santa Barbara|Santa Barbara|California|United States|Americas|34.426|-119.840","PSP|Palm Springs International|Palm Springs|California|United States|Americas|33.830|-116.507","LGB|Long Beach|Long Beach|California|United States|Americas|33.818|-118.152","ONT|Ontario International|Ontario|California|United States|Americas|34.056|-117.601","MRY|Monterey Regional|Monterey|California|United States|Americas|36.587|-121.843","BFL|Meadows Field|Bakersfield|California|United States|Americas|35.434|-119.057","SRQ|Sarasota-Bradenton Intl|Sarasota|Florida|United States|Americas|27.395|-82.554","EYW|Key West International|Key West|Florida|United States|Americas|24.556|-81.760","PNS|Pensacola International|Pensacola|Florida|United States|Americas|30.473|-87.187","VPS|Destin-Fort Walton Beach|Valparaiso|Florida|United States|Americas|30.483|-86.525","TLH|Tallahassee International|Tallahassee|Florida|United States|Americas|30.396|-84.350","DAB|Daytona Beach International|Daytona Beach|Florida|United States|Americas|29.180|-81.058","MLB|Melbourne Orlando Intl|Melbourne|Florida|United States|Americas|28.103|-80.645","MAF|Midland International Air & Space|Midland|Texas|United States|Americas|31.942|-102.202","LBB|Lubbock Preston Smith Intl|Lubbock|Texas|United States|Americas|33.664|-101.823","CRP|Corpus Christi International|Corpus Christi|Texas|United States|Americas|27.770|-97.501","HRL|Valley International|Harlingen|Texas|United States|Americas|26.229|-97.654","MFE|McAllen International|McAllen|Texas|United States|Americas|26.176|-98.239","AMA|Rick Husband Amarillo Intl|Amarillo|Texas|United States|Americas|35.219|-101.706","JNU|Juneau International|Juneau|Alaska|United States|Americas|58.355|-134.576","KTN|Ketchikan International|Ketchikan|Alaska|United States|Americas|55.356|-131.714","ITO|Hilo International|Hilo|Hawaii|United States|Americas|19.721|-155.048","STT|Cyril E. King|St. Thomas|US Virgin Islands|United States|Americas|18.337|-64.973","STX|Henry E. Rohlsen|St. Croix|US Virgin Islands|United States|Americas|17.702|-64.799","BOH|Bournemouth|Bournemouth|Dorset|United Kingdom|Europe|50.780|-1.843","SOU|Southampton|Southampton|Hampshire|United Kingdom|Europe|50.950|-1.357","EXT|Exeter|Exeter|Devon|United Kingdom|Europe|50.734|-3.414","CWL|Cardiff|Cardiff|Wales|United Kingdom|Europe|51.397|-3.343","EMA|East Midlands|Derby|Leicestershire|United Kingdom|Europe|52.831|-1.328","INV|Inverness|Inverness|Scotland|United Kingdom|Europe|57.542|-4.048","BHD|George Best Belfast City|Belfast|Northern Ireland|United Kingdom|Europe|54.618|-5.872","JER|Jersey|St. Helier|Jersey|United Kingdom|Europe|49.208|-2.196","GCI|Guernsey|St. Peter Port|Guernsey|United Kingdom|Europe|49.435|-2.602","IOM|Isle of Man|Castletown|Isle of Man|United Kingdom|Europe|54.083|-4.624","KIR|Kerry|Farranfore|Munster|Ireland|Europe|52.181|-9.524","NOC|Ireland West Knock|Knock|Connacht|Ireland|Europe|53.910|-8.819","BVA|Paris-Beauvais|Beauvais|Hauts-de-France|France|Europe|49.454|2.113","BIQ|Biarritz Pays Basque|Biarritz|Nouvelle-Aquitaine|France|Europe|43.468|-1.523","MPL|Montpellier-Mediterranee|Montpellier|Occitanie|France|Europe|43.576|3.963","RNS|Rennes-Saint-Jacques|Rennes|Brittany|France|Europe|48.069|-1.735","BES|Brest Bretagne|Brest|Brittany|France|Europe|48.448|-4.418","TLN|Toulon-Hyeres|Toulon|Provence-Alpes-Cote d'Azur|France|Europe|43.097|6.146","AJA|Ajaccio Napoleon Bonaparte|Ajaccio|Corsica|France|Europe|41.924|8.803","BIA|Bastia-Poretta|Bastia|Corsica|France|Europe|42.553|9.484","FSC|Figari-Sud Corse|Figari|Corsica|France|Europe|41.501|9.098","CCF|Carcassonne|Carcassonne|Occitanie|France|Europe|43.216|2.306","GNB|Grenoble Alpes-Isere|Grenoble|Auvergne-Rhone-Alpes|France|Europe|45.363|5.329","CFE|Clermont-Ferrand Auvergne|Clermont-Ferrand|Auvergne-Rhone-Alpes|France|Europe|45.787|3.169","FMM|Memmingen|Memmingen|Bavaria|Germany|Europe|47.989|10.239","HHN|Frankfurt-Hahn|Hahn|Rhineland-Palatinate|Germany|Europe|49.949|7.264","FMO|Munster Osnabruck|Munster|North Rhine-Westphalia|Germany|Europe|52.135|7.685","PAD|Paderborn Lippstadt|Paderborn|North Rhine-Westphalia|Germany|Europe|51.614|8.616","FDH|Friedrichshafen|Friedrichshafen|Baden-Wurttemberg|Germany|Europe|47.671|9.511","FKB|Karlsruhe/Baden-Baden|Baden-Baden|Baden-Wurttemberg|Germany|Europe|48.779|8.081","SCN|Saarbrucken|Saarbrucken|Saarland|Germany|Europe|49.215|7.109","LBC|Lubeck|Lubeck|Schleswig-Holstein|Germany|Europe|53.805|10.719","GRQ|Groningen Eelde|Groningen|Drenthe|Netherlands|Europe|53.120|6.579","MST|Maastricht Aachen|Maastricht|Limburg|Netherlands|Europe|50.912|5.770","ANR|Antwerp International|Antwerp|Antwerp|Belgium|Europe|51.189|4.460","OST|Ostend-Bruges International|Ostend|West Flanders|Belgium|Europe|51.199|2.862","LGG|Liege|Liege|Wallonia|Belgium|Europe|50.637|5.443","LUG|Lugano|Lugano|Ticino|Switzerland|Europe|46.004|8.911","ACH|St. Gallen-Altenrhein|Altenrhein|St. Gallen|Switzerland|Europe|47.485|9.561","LNZ|Linz|Linz|Upper Austria|Austria|Europe|48.233|14.188","KLU|Klagenfurt|Klagenfurt|Carinthia|Austria|Europe|46.642|14.338","TSF|Treviso Antonio Canova|Treviso|Veneto|Italy|Europe|45.648|12.194","TRS|Trieste Friuli Venezia Giulia|Trieste|Friuli-Venezia Giulia|Italy|Europe|45.828|13.472","AOI|Ancona Falconara|Ancona|Marche|Italy|Europe|43.616|13.362","PSR|Abruzzo|Pescara|Abruzzo|Italy|Europe|42.432|14.181","BDS|Brindisi Salento|Brindisi|Apulia|Italy|Europe|40.658|17.947","SUF|Lamezia Terme|Lamezia Terme|Calabria|Italy|Europe|38.905|16.242","REG|Reggio Calabria|Reggio Calabria|Calabria|Italy|Europe|38.071|15.652","AHO|Alghero-Fertilia|Alghero|Sardinia|Italy|Europe|40.632|8.291","TPS|Trapani-Birgi|Trapani|Sicily|Italy|Europe|37.911|12.488","PEG|Perugia San Francesco d'Assisi|Perugia|Umbria|Italy|Europe|43.096|12.513","RMI|Rimini Federico Fellini|Rimini|Emilia-Romagna|Italy|Europe|44.020|12.612","PMF|Parma|Parma|Emilia-Romagna|Italy|Europe|44.825|10.296","TFN|Tenerife North|Tenerife|Canary Islands|Spain|Europe|28.483|-16.341","ACE|Lanzarote Cesar Manrique|Arrecife|Canary Islands|Spain|Europe|28.945|-13.605","FUE|Fuerteventura|Puerto del Rosario|Canary Islands|Spain|Europe|28.453|-13.864","SPC|La Palma|Santa Cruz de La Palma|Canary Islands|Spain|Europe|28.627|-17.756","MAH|Menorca|Mahon|Balearic Islands|Spain|Europe|39.863|4.219","GRO|Girona-Costa Brava|Girona|Catalonia|Spain|Europe|41.901|2.761","REU|Reus|Reus|Catalonia|Spain|Europe|41.147|1.167","ZAZ|Zaragoza|Zaragoza|Aragon|Spain|Europe|41.666|-1.042","SDR|Seve Ballesteros-Santander|Santander|Cantabria|Spain|Europe|43.427|-3.820","OVD|Asturias|Oviedo|Asturias|Spain|Europe|43.564|-6.035","VGO|Vigo-Peinador|Vigo|Galicia|Spain|Europe|42.232|-8.627","LCG|A Coruna|A Coruna|Galicia|Spain|Europe|43.302|-8.377","GRX|Federico Garcia Lorca Granada|Granada|Andalusia|Spain|Europe|37.189|-3.777","XRY|Jerez|Jerez de la Frontera|Andalusia|Spain|Europe|36.745|-6.060","LEI|Almeria|Almeria|Andalusia|Spain|Europe|36.844|-2.370","RMU|Region de Murcia International|Murcia|Murcia|Spain|Europe|37.803|-1.125","PNA|Pamplona|Pamplona|Navarre|Spain|Europe|42.770|-1.646","TER|Lajes Field|Terceira|Azores|Portugal|Europe|38.762|-27.091","PXO|Porto Santo|Porto Santo|Madeira|Portugal|Europe|33.073|-16.350","CHQ|Chania Ioannis Daskalogiannis|Chania|Crete|Greece|Europe|35.532|24.150","KGS|Kos Hippocrates|Kos|South Aegean|Greece|Europe|36.793|27.092","ZTH|Zakynthos Dionysios Solomos|Zakynthos|Ionian Islands|Greece|Europe|37.751|20.884","EFL|Kefalonia Anna Pollatou|Kefalonia|Ionian Islands|Greece|Europe|38.120|20.500","PVK|Aktion National|Preveza|Epirus|Greece|Europe|38.925|20.765","KLX|Kalamata International|Kalamata|Peloponnese|Greece|Europe|37.068|22.026","MJT|Mytilene International|Lesbos|North Aegean|Greece|Europe|39.057|26.598","SMI|Samos Aristarchos|Samos|North Aegean|Greece|Europe|37.690|26.912","JSI|Skiathos Alexandros Papadiamantis|Skiathos|Thessaly|Greece|Europe|39.177|23.504","PFO|Paphos International|Paphos|Paphos|Cyprus|Europe|34.718|32.486","AAL|Aalborg|Aalborg|North Denmark|Denmark|Europe|57.093|9.849","AAR|Aarhus|Aarhus|Central Denmark|Denmark|Europe|56.300|10.619","FAE|Vagar|Faroe Islands|Faroe Islands|Denmark|Europe|62.064|-7.277","BMA|Stockholm Bromma|Stockholm|Stockholm|Sweden|Europe|59.354|17.942","NYO|Stockholm Skavsta|Nykoping|Sodermanland|Sweden|Europe|58.789|16.912","UME|Umea|Umea|Vasterbotten|Sweden|Europe|63.792|20.283","LLA|Lulea|Lulea|Norrbotten|Sweden|Europe|65.544|22.122","KRN|Kiruna|Kiruna|Norrbotten|Sweden|Europe|67.822|20.337","VBY|Visby|Visby|Gotland|Sweden|Europe|57.663|18.346","AES|Alesund Vigra|Alesund|More og Romsdal|Norway|Europe|62.562|6.120","BOO|Bodo|Bodo|Nordland|Norway|Europe|67.269|14.365","KRS|Kristiansand Kjevik|Kristiansand|Agder|Norway|Europe|58.204|8.085","EVE|Harstad/Narvik Evenes|Evenes|Nordland|Norway|Europe|68.491|16.678","LYR|Svalbard Longyear|Longyearbyen|Svalbard|Norway|Europe|78.246|15.466","TKU|Turku|Turku|Southwest Finland|Finland|Europe|60.514|22.263","TMP|Tampere-Pirkkala|Tampere|Pirkanmaa|Finland|Europe|61.414|23.604","OUL|Oulu|Oulu|North Ostrobothnia|Finland|Europe|64.930|25.355","IVL|Ivalo|Ivalo|Lapland|Finland|Europe|68.607|27.405","KTT|Kittila|Kittila|Lapland|Finland|Europe|67.701|24.847","AEY|Akureyri|Akureyri|Northeastern|Iceland|Europe|65.660|-18.073","RZE|Rzeszow-Jasionka|Rzeszow|Subcarpathian|Poland|Europe|50.110|22.019","SZZ|Szczecin-Goleniow|Szczecin|West Pomeranian|Poland|Europe|53.585|14.902","BZG|Bydgoszcz Ignacy Jan Paderewski|Bydgoszcz|Kuyavian-Pomeranian|Poland|Europe|53.097|17.978","LUZ|Lublin|Lublin|Lublin|Poland|Europe|51.240|22.714","WMI|Warsaw Modlin|Modlin|Masovian|Poland|Europe|52.451|20.652","BRQ|Brno-Turany|Brno|South Moravian|Czechia|Europe|49.151|16.694","DEB|Debrecen International|Debrecen|Hajdu-Bihar|Hungary|Europe|47.489|21.615","KSC|Kosice International|Kosice|Kosice|Slovakia|Europe|48.663|21.241","TSR|Timisoara Traian Vuia|Timisoara|Timis|Romania|Europe|45.810|21.338","IAS|Iasi International|Iasi|Iasi|Romania|Europe|47.178|27.621","BOJ|Burgas|Burgas|Burgas|Bulgaria|Europe|42.570|27.515","ZAD|Zadar|Zadar|Zadar|Croatia|Europe|44.108|15.347","PUY|Pula|Pula|Istria|Croatia|Europe|44.894|13.922","RJK|Rijeka|Rijeka|Primorje-Gorski Kotar|Croatia|Europe|45.217|14.570","TIV|Tivat|Tivat|Tivat|Montenegro|Europe|42.405|18.723","KUN|Kaunas|Kaunas|Kaunas|Lithuania|Europe|54.964|24.085","PLQ|Palanga International|Palanga|Klaipeda|Lithuania|Europe|55.973|21.094","KIV|Chisinau International|Chisinau|Chisinau|Moldova|Europe|46.928|28.931","KBP|Boryspil International|Kyiv|Kyiv|Ukraine|Europe|50.345|30.895","LWO|Lviv Danylo Halytskyi Intl|Lviv|Lviv|Ukraine|Europe|49.812|23.956","ODS|Odesa International|Odesa|Odesa|Ukraine|Europe|46.427|30.677","VKO|Vnukovo International|Moscow|Moscow|Russia|Europe|55.592|37.261","AER|Sochi International|Sochi|Krasnodar|Russia|Europe|43.450|39.957","KZN|Kazan International|Kazan|Tatarstan|Russia|Europe|55.606|49.279","SVX|Koltsovo International|Yekaterinburg|Sverdlovsk|Russia|Asia|56.743|60.803","OVB|Tolmachevo|Novosibirsk|Novosibirsk|Russia|Asia|55.013|82.651","KRR|Krasnodar International|Krasnodar|Krasnodar|Russia|Europe|45.035|39.170","IKT|Irkutsk International|Irkutsk|Irkutsk|Russia|Asia|52.268|104.389","KHV|Khabarovsk Novy|Khabarovsk|Khabarovsk|Russia|Asia|48.528|135.188","UFA|Ufa International|Ufa|Bashkortostan|Russia|Europe|54.557|55.874","KUF|Kurumoch International|Samara|Samara|Russia|Europe|53.505|50.164","KJA|Krasnoyarsk International|Krasnoyarsk|Krasnoyarsk|Russia|Asia|56.173|92.493","BUS|Batumi International|Batumi|Adjara|Georgia|Asia|41.610|41.600","MSQ|Minsk National|Minsk|Minsk|Belarus|Europe|53.883|28.031","ASB|Ashgabat International|Ashgabat|Ashgabat|Turkmenistan|Asia|37.987|58.361","BHK|Bukhara International|Bukhara|Bukhara|Uzbekistan|Asia|39.775|64.483","UGC|Urgench International|Urgench|Khorezm|Uzbekistan|Asia|41.584|60.642","CIT|Shymkent International|Shymkent|Shymkent|Kazakhstan|Asia|42.364|69.479","SCO|Aktau|Aktau|Mangystau|Kazakhstan|Asia|43.860|51.092","GUW|Atyrau|Atyrau|Atyrau|Kazakhstan|Asia|47.122|51.821","KZT|Zhezkazgan|Zhezkazgan|Ulytau|Kazakhstan|Asia|47.708|67.738","CZX|Changzhou Benniu|Changzhou|Jiangsu|China|Asia|31.920|119.779","NTG|Nantong Xingdong|Nantong|Jiangsu|China|Asia|32.071|120.976","YNT|Yantai Penglai International|Yantai|Shandong|China|Asia|37.658|120.985","WEH|Weihai Dashuibo|Weihai|Shandong|China|Asia|37.187|122.229","SJW|Shijiazhuang Zhengding|Shijiazhuang|Hebei|China|Asia|38.281|114.697","JJN|Quanzhou Jinjiang|Quanzhou|Fujian|China|Asia|24.796|118.590","HLD|Hulunbuir Hailar|Hailar|Inner Mongolia|China|Asia|49.205|119.825","BAV|Baotou Donghe|Baotou|Inner Mongolia|China|Asia|40.560|109.997","JHG|Xishuangbanna Gasa|Jinghong|Yunnan|China|Asia|21.974|100.760","DLU|Dali Fengyi|Dali|Yunnan|China|Asia|25.649|100.319","DIG|Diqing Shangri-La|Shangri-La|Yunnan|China|Asia|27.794|99.677","YIH|Yichang Sanxia|Yichang|Hubei|China|Asia|30.552|111.481","TXN|Huangshan Tunxi|Huangshan|Anhui|China|Asia|29.733|118.256","KOW|Ganzhou Huangjin|Ganzhou|Jiangxi|China|Asia|25.852|114.779","LYA|Luoyang Beijiao|Luoyang|Henan|China|Asia|34.741|112.388","NBS|Changbaishan|Baishan|Jilin|China|Asia|42.067|127.610","OBO|Tokachi-Obihiro|Obihiro|Hokkaido|Japan|Asia|42.733|143.217","MMB|Memanbetsu|Ozora|Hokkaido|Japan|Asia|43.881|144.164","UKB|Kobe|Kobe|Hyogo|Japan|Asia|34.633|135.224","KKJ|Kitakyushu|Kitakyushu|Fukuoka|Japan|Asia|33.846|131.035","UBJ|Yamaguchi Ube|Ube|Yamaguchi|Japan|Asia|33.930|131.279","TTJ|Tottori Sand Dunes|Tottori|Tottori|Japan|Asia|35.530|134.166","SHM|Nanki-Shirahama|Shirahama|Wakayama|Japan|Asia|33.662|135.364","HNA|Iwate Hanamaki|Hanamaki|Iwate|Japan|Asia|39.429|141.135","GAJ|Yamagata|Higashine|Yamagata|Japan|Asia|38.412|140.371","FKS|Fukushima|Sukagawa|Fukushima|Japan|Asia|37.227|140.431","MMJ|Shinshu-Matsumoto|Matsumoto|Nagano|Japan|Asia|36.167|137.923","HSG|Saga|Saga|Saga|Japan|Asia|33.150|130.302","FUJ|Fukue|Goto|Nagasaki|Japan|Asia|32.666|128.833","UEO|Kumejima|Kumejima|Okinawa|Japan|Asia|26.363|126.714","KTD|Kitadaito|Kitadaito|Okinawa|Japan|Asia|25.945|131.327","OGN|Yonaguni|Yonaguni|Okinawa|Japan|Asia|24.467|122.978","ULH|AlUla International|AlUla|Al Madinah|Saudi Arabia|Asia|26.483|38.117","ELQ|Prince Naif bin Abdulaziz|Buraidah|Al-Qassim|Saudi Arabia|Asia|26.303|43.774","GIZ|King Abdullah bin Abdulaziz|Jazan|Jazan|Saudi Arabia|Asia|16.901|42.586","TUU|Prince Sultan bin Abdulaziz|Tabuk|Tabuk|Saudi Arabia|Asia|28.365|36.619","HAS|Hail International|Hail|Hail|Saudi Arabia|Asia|27.438|41.686","AJF|Al-Jouf|Sakaka|Al-Jouf|Saudi Arabia|Asia|29.785|40.100","RKT|Ras Al Khaimah International|Ras Al Khaimah|Ras Al Khaimah|UAE|Asia|25.613|55.939","AAN|Al Ain International|Al Ain|Abu Dhabi|UAE|Asia|24.262|55.609","OHS|Sohar International|Sohar|Al Batinah North|Oman|Asia|24.387|56.626","KHS|Khasab|Khasab|Musandam|Oman|Asia|26.171|56.241","BSR|Basra International|Basra|Basra|Iraq|Asia|30.549|47.662","NJF|Al Najaf International|Najaf|Najaf|Iraq|Asia|31.990|44.404","ISU|Sulaimaniyah International|Sulaymaniyah|Kurdistan|Iraq|Asia|35.561|45.317","GZT|Gaziantep Oguzeli|Gaziantep|Gaziantep|Turkey|Asia|36.947|37.479","ADA|Adana Sakirpasa|Adana|Adana|Turkey|Asia|36.982|35.280","KYA|Konya|Konya|Konya|Turkey|Asia|37.979|32.562","DIY|Diyarbakir|Diyarbakir|Diyarbakir|Turkey|Asia|37.894|40.201","ERZ|Erzurum|Erzurum|Erzurum|Turkey|Asia|39.956|41.170","VAN|Van Ferit Melen|Van|Van|Turkey|Asia|38.468|43.332","SZF|Samsun-Carsamba|Samsun|Samsun|Turkey|Asia|41.255|36.567","IXL|Kushok Bakula Rimpochee|Leh|Ladakh|India|Asia|34.136|77.546","IXZ|Veer Savarkar International|Port Blair|Andaman & Nicobar|India|Asia|11.641|92.730","STV|Surat|Surat|Gujarat|India|Asia|21.114|72.742","BDQ|Vadodara|Vadodara|Gujarat|India|Asia|22.336|73.226","BHO|Raja Bhoj|Bhopal|Madhya Pradesh|India|Asia|23.288|77.337","RPR|Swami Vivekananda|Raipur|Chhattisgarh|India|Asia|21.180|81.739","IXR|Birsa Munda|Ranchi|Jharkhand|India|Asia|23.314|85.322","DED|Dehradun Jolly Grant|Dehradun|Uttarakhand|India|Asia|30.190|78.180","JDH|Jodhpur|Jodhpur|Rajasthan|India|Asia|26.251|73.049","JSA|Jaisalmer|Jaisalmer|Rajasthan|India|Asia|26.889|70.865","IXA|Maharaja Bir Bikram|Agartala|Tripura|India|Asia|23.887|91.240","IMF|Imphal International|Imphal|Manipur|India|Asia|24.760|93.897","MCY|Sunshine Coast|Maroochydore|Queensland|Australia|Oceania|-26.603|153.091","PPP|Whitsunday Coast|Proserpine|Queensland|Australia|Oceania|-20.495|148.552","MKY|Mackay|Mackay|Queensland|Australia|Oceania|-21.172|149.180","ROK|Rockhampton|Rockhampton|Queensland|Australia|Oceania|-23.382|150.475","HTI|Great Barrier Reef|Hamilton Island|Queensland|Australia|Oceania|-20.358|148.952","NTL|Newcastle|Newcastle|New South Wales|Australia|Oceania|-32.795|151.834","BNK|Ballina Byron Gateway|Ballina|New South Wales|Australia|Oceania|-28.834|153.562","CFS|Coffs Harbour|Coffs Harbour|New South Wales|Australia|Oceania|-30.321|153.116","AVV|Avalon|Geelong|Victoria|Australia|Oceania|-38.039|144.469","LST|Launceston|Launceston|Tasmania|Australia|Oceania|-41.545|147.214","ASP|Alice Springs|Alice Springs|Northern Territory|Australia|Oceania|-23.807|133.902","BME|Broome International|Broome|Western Australia|Australia|Oceania|-17.945|122.232","KTA|Karratha|Karratha|Western Australia|Australia|Oceania|-20.712|116.773","PHE|Port Hedland International|Port Hedland|Western Australia|Australia|Oceania|-20.378|118.626","DUD|Dunedin|Dunedin|Otago|New Zealand|Oceania|-45.928|170.198","NPL|New Plymouth|New Plymouth|Taranaki|New Zealand|Oceania|-39.009|174.179","NPE|Hawke's Bay|Napier|Hawke's Bay|New Zealand|Oceania|-39.466|176.870","NSN|Nelson|Nelson|Nelson|New Zealand|Oceania|-41.298|173.221","SUV|Nausori International|Suva|Central|Fiji|Oceania|-18.043|178.559","VLI|Bauerfield International|Port Vila|Shefa|Vanuatu|Oceania|-17.699|168.320","HIR|Honiara International|Honiara|Guadalcanal|Solomon Islands|Oceania|-9.428|160.055","TBU|Fua'amotu International|Nuku'alofa|Tongatapu|Tonga|Oceania|-21.241|-175.150","RAR|Rarotonga International|Avarua|Rarotonga|Cook Islands|Oceania|-21.203|-159.806","GYN|Santa Genoveva|Goiania|Goias|Brazil|Americas|-16.632|-49.221","NAT|Sao Goncalo do Amarante Intl|Natal|Rio Grande do Norte|Brazil|Americas|-5.768|-35.376","MCZ|Zumbi dos Palmares Intl|Maceio|Alagoas|Brazil|Americas|-9.511|-35.792","VIX|Eurico de Aguiar Salles|Vitoria|Espirito Santo|Brazil|Americas|-20.258|-40.286","CGB|Marechal Rondon International|Cuiaba|Mato Grosso|Brazil|Americas|-15.653|-56.117","CGR|Campo Grande International|Campo Grande|Mato Grosso do Sul|Brazil|Americas|-20.469|-54.672","SLZ|Marechal Cunha Machado Intl|Sao Luis|Maranhao|Brazil|Americas|-2.585|-44.234","JPA|Presidente Castro Pinto Intl|Joao Pessoa|Paraiba|Brazil|Americas|-7.146|-34.949","AJU|Santa Maria|Aracaju|Sergipe|Brazil|Americas|-10.984|-37.070","NVT|Ministro Victor Konder Intl|Navegantes|Santa Catarina|Brazil|Americas|-26.880|-48.651","BPS|Porto Seguro|Porto Seguro|Bahia|Brazil|Americas|-16.439|-39.081","YHM|John C. Munro Hamilton Intl|Hamilton|Ontario|Canada|Americas|43.174|-79.935","YXU|London International|London|Ontario|Canada|Americas|43.036|-81.154","YQT|Thunder Bay International|Thunder Bay|Ontario|Canada|Americas|48.372|-89.324","YMM|Fort McMurray International|Fort McMurray|Alberta|Canada|Americas|56.653|-111.222","YXY|Erik Nielsen Whitehorse Intl|Whitehorse|Yukon|Canada|Americas|60.710|-135.067","YZF|Yellowknife|Yellowknife|Northwest Territories|Canada|Americas|62.463|-114.440","YQM|Greater Moncton Romeo LeBlanc|Moncton|New Brunswick|Canada|Americas|46.112|-64.679","YFC|Fredericton International|Fredericton|New Brunswick|Canada|Americas|45.869|-66.537","YYG|Charlottetown|Charlottetown|Prince Edward Island|Canada|Americas|46.290|-63.121","ASW|Aswan International|Aswan|Aswan|Egypt|Africa|23.964|32.820","HBE|Borg El Arab International|Alexandria|Alexandria|Egypt|Africa|30.918|29.696","NDR|Nador International|Nador|Oriental|Morocco|Africa|34.989|-3.028","OUD|Oujda Angads|Oujda|Oriental|Morocco|Africa|34.787|-1.924","RBA|Rabat-Sale|Rabat|Rabat-Sale-Kenitra|Morocco|Africa|34.051|-6.752","DJE|Djerba-Zarzis International|Djerba|Medenine|Tunisia|Africa|33.875|10.775","MIR|Monastir Habib Bourguiba|Monastir|Monastir|Tunisia|Africa|35.758|10.755","ORN|Oran Ahmed Ben Bella|Oran|Oran|Algeria|Africa|35.624|-0.621","CZL|Mohamed Boudiaf International|Constantine|Constantine|Algeria|Africa|36.276|6.620","PLZ|Chief Dawid Stuurman Intl|Gqeberha|Eastern Cape|South Africa|Africa|-33.985|25.617","GRJ|George|George|Western Cape|South Africa|Africa|-34.006|22.379","HLA|Lanseria International|Johannesburg|Gauteng|South Africa|Africa|-25.939|27.926","BFN|Bram Fischer International|Bloemfontein|Free State|South Africa|Africa|-29.093|26.302","HRE|Robert Gabriel Mugabe Intl|Harare|Harare|Zimbabwe|Africa|-17.932|31.093","LLW|Kamuzu International|Lilongwe|Central|Malawi|Africa|-13.789|33.781","LVI|Harry Mwanga Nkumbula Intl|Livingstone|Southern|Zambia|Africa|-17.822|25.823","BJM|Melchior Ndadaye International|Bujumbura|Bujumbura|Burundi|Africa|-3.324|29.319","KIS|Kisumu International|Kisumu|Kisumu|Kenya|Africa|-0.086|34.729","MYD|Malindi|Malindi|Kilifi|Kenya|Africa|-3.229|40.102","NSI|Yaounde Nsimalen International|Yaounde|Centre|Cameroon|Africa|3.723|11.553","DLA|Douala International|Douala|Littoral|Cameroon|Africa|4.006|9.720","PHC|Port Harcourt International|Port Harcourt|Rivers|Nigeria|Africa|5.016|6.950","KAN|Mallam Aminu Kano Intl|Kano|Kano|Nigeria|Africa|12.048|8.525","SID|Amilcar Cabral International|Sal|Sal|Cape Verde|Africa|16.741|-22.949","RAI|Nelson Mandela International|Praia|Santiago|Cape Verde|Africa|14.925|-23.494","BJL|Banjul International|Banjul|West Coast|Gambia|Africa|13.338|-16.652","LFW|Gnassingbe Eyadema Intl|Lome|Maritime|Togo|Africa|6.166|1.254","COO|Cadjehoun|Cotonou|Littoral|Benin|Africa|6.357|2.384","OUA|Ouagadougou|Ouagadougou|Centre|Burkina Faso|Africa|12.353|-1.512","FIH|N'djili International|Kinshasa|Kinshasa|DR Congo|Africa|-4.386|15.445","RUN|Roland Garros|Saint-Denis|Reunion|France|Africa|-20.887|55.510","DZA|Dzaoudzi-Pamandzi Intl|Mamoudzou|Mayotte|France|Africa|-12.805|45.281"];
  const AIRPORTS = RAW_AIRPORTS.map(s => {
    const p = s.split('|');
    return { code: p[0], name: p[1], city: p[2], region: p[3], country: p[4], cont: p[5], lat: +p[6], lng: +p[7] };
  });
  const AP_MAP = Object.create(null);
  AIRPORTS.forEach(a => { AP_MAP[a.code] = a; });
  window.WNI_AIRPORTS_COUNT = AIRPORTS.length;
  window.WNI_AIRPORTS = AIRPORTS;

  // Real airlines & real aircraft fleets
  const AIRLINES = [
    { code: 'GA', name: 'Garuda Indonesia', color: '#005b96', bag: 30, fleet: ['Boeing 737-800', 'Airbus A330-300', 'Airbus A330-900neo', 'Boeing 777-300ER'], mult: 1.48 },
    { code: '8B', name: 'TransNusa', color: '#0284c7', bag: 20, fleet: ['Airbus A320', 'Airbus A321-100/200', 'COMAC C909'], mult: 0.92 },
    { code: 'IP', name: 'Pelita Air', color: '#dc2626', bag: 30, fleet: ['Airbus A320'], mult: 1.12 },
    { code: 'ID', name: 'Batik Air', color: '#b91c1c', bag: 20, fleet: ['Airbus A320', 'Airbus A320neo', 'Boeing 737-800'], mult: 1.15 },
    { code: 'QG', name: 'Citilink', color: '#16a34a', bag: 20, fleet: ['Airbus A320neo', 'ATR 72-600'], mult: 0.96 },
    { code: 'JT', name: 'Lion Air', color: '#ea580c', bag: 0, fleet: ['Boeing 737-800', 'Boeing 737-900ER'], mult: 0.85 },
    { code: 'SQ', name: 'Singapore Airlines', color: '#1e3a8a', bag: 30, fleet: ['Airbus A350-900', 'Boeing 787-10 Dreamliner', 'Boeing 777-300ER', 'Airbus A380-800'], mult: 1.68 },
    { code: 'TR', name: 'Scoot', color: '#eab308', bag: 0, fleet: ['Airbus A320neo', 'Boeing 787-9 Dreamliner'], mult: 0.88 },
    { code: 'MH', name: 'Malaysia Airlines', color: '#0369a1', bag: 25, fleet: ['Boeing 737-800', 'Airbus A330-300', 'Airbus A350-900'], mult: 1.24 },
    { code: 'AK', name: 'AirAsia', color: '#e11d48', bag: 0, fleet: ['Airbus A320', 'Airbus A321neo'], mult: 0.82 },
    { code: 'TG', name: 'Thai Airways', color: '#7e22ce', bag: 30, fleet: ['Airbus A320', 'Airbus A350-900', 'Boeing 777-300ER'], mult: 1.32 },
    { code: 'VN', name: 'Vietnam Airlines', color: '#0f766e', bag: 23, fleet: ['Airbus A321neo', 'Airbus A350-900', 'Boeing 787-9 Dreamliner'], mult: 1.18 },
    { code: 'CX', name: 'Cathay Pacific', color: '#065f46', bag: 23, fleet: ['Airbus A321neo', 'Airbus A330-300', 'Airbus A350-900', 'Boeing 777-300ER'], mult: 1.46 },
    { code: 'NH', name: 'All Nippon Airways', color: '#1d4ed8', bag: 46, fleet: ['Boeing 787-9 Dreamliner', 'Boeing 777-300ER'], mult: 1.72 },
    { code: 'JL', name: 'Japan Airlines', color: '#991b1b', bag: 46, fleet: ['Boeing 787-8 Dreamliner', 'Airbus A350-1000'], mult: 1.66 },
    { code: 'KE', name: 'Korean Air', color: '#0284c7', bag: 23, fleet: ['Airbus A330-300', 'Boeing 787-9 Dreamliner', 'Boeing 777-300ER'], mult: 1.50 },
    { code: 'EK', name: 'Emirates', color: '#b91c1c', bag: 30, fleet: ['Boeing 777-300ER', 'Airbus A380-800'], mult: 1.75 },
    { code: 'QR', name: 'Qatar Airways', color: '#881337', bag: 30, fleet: ['Airbus A350-900', 'Boeing 787-9 Dreamliner', 'Boeing 777-300ER'], mult: 1.70 },
    { code: 'EY', name: 'Etihad Airways', color: '#92400e', bag: 25, fleet: ['Boeing 787-9 Dreamliner', 'Airbus A350-1000'], mult: 1.62 },
    { code: 'SV', name: 'Saudia', color: '#14532d', bag: 23, fleet: ['Boeing 777-300ER', 'Boeing 787-9 Dreamliner'], mult: 1.42 },
    { code: 'TK', name: 'Turkish Airlines', color: '#dc2626', bag: 30, fleet: ['Airbus A350-900', 'Boeing 787-9 Dreamliner', 'Boeing 777-300ER'], mult: 1.52 },
    { code: 'LH', name: 'Lufthansa', color: '#1e3a8a', bag: 23, fleet: ['Airbus A320neo', 'Airbus A350-900', 'Boeing 747-8'], mult: 1.56 },
    { code: 'KL', name: 'KLM Royal Dutch', color: '#0284c7', bag: 23, fleet: ['Boeing 777-300ER', 'Boeing 787-9 Dreamliner'], mult: 1.54 },
    { code: 'AF', name: 'Air France', color: '#1d4ed8', bag: 23, fleet: ['Airbus A350-900', 'Boeing 777-300ER'], mult: 1.55 },
    { code: 'BA', name: 'British Airways', color: '#1e40af', bag: 23, fleet: ['Airbus A350-1000', 'Boeing 787-9 Dreamliner'], mult: 1.60 },
    { code: 'QF', name: 'Qantas', color: '#be123c', bag: 30, fleet: ['Airbus A330-300', 'Boeing 787-9 Dreamliner', 'Airbus A380-800'], mult: 1.58 },
    { code: 'UA', name: 'United Airlines', color: '#0369a1', bag: 23, fleet: ['Boeing 787-9 Dreamliner', 'Boeing 777-300ER'], mult: 1.49 },
    { code: 'DL', name: 'Delta Air Lines', color: '#1e3a8a', bag: 23, fleet: ['Airbus A350-900', 'Airbus A330-900neo'], mult: 1.51 },
  ];

  const FARE_TIERS = [
    { id: 'eco_promo', name: 'Economy Promo', mult: 1.0, cabin: 7, resch: 'Reschedule fee berlaku', refund: 'Non-refundable' },
    { id: 'eco_value', name: 'Economy Value', mult: 1.14, cabin: 7, resch: 'Reschedule fee ringan', refund: 'Refund sebagian (50%)' },
    { id: 'eco_flex', name: 'Economy Flex', mult: 1.28, cabin: 7, resch: 'Free reschedule', refund: 'Refund hingga 80%' },
    { id: 'prem_eco', name: 'Premium Economy', mult: 1.78, cabin: 10, resch: 'Free reschedule', refund: 'Refund hingga 85%' },
    { id: 'business', name: 'Business Class', mult: 3.15, cabin: 14, resch: 'Free reschedule', refund: 'Full refund' },
    { id: 'first', name: 'First Class', mult: 5.4, cabin: 14, resch: 'Free reschedule', refund: 'Full refund + Lounge VIP' },
  ];

  const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const MONTHS_FULL = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DAYS_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const DAYS_FULL = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

  const pad2 = (n) => String(n).padStart(2, '0');
  const isoDate = (y, m0, d) => `${y}-${pad2(m0 + 1)}-${pad2(d)}`;
  const parseIso = (s) => {
    const p = String(s || '2026-12-28').split('-').map(Number);
    return new Date(p[0] || 2026, (p[1] || 12) - 1, p[2] || 28);
  };
  const addDays = (s, n) => {
    const dt = parseIso(s);
    dt.setDate(dt.getDate() + n);
    return isoDate(dt.getFullYear(), dt.getMonth(), dt.getDate());
  };
  const fmtShortDate = (s) => {
    const dt = parseIso(s);
    return `${DAYS_SHORT[dt.getDay()]}, ${dt.getDate()} ${MONTHS_SHORT[dt.getMonth()]}`;
  };
  const fmtFullDate = (s) => {
    const dt = parseIso(s);
    return `${dt.getDate()} ${MONTHS_SHORT[dt.getMonth()]} ${dt.getFullYear()}`;
  };
  const fmtDayName = (s) => DAYS_FULL[parseIso(s).getDay()];
  const fmtCompactRange = (a, b, rt) => {
    const da = parseIso(a), db = parseIso(b);
    if (!rt) return fmtFullDate(a);
    if (da.getMonth() === db.getMonth() && da.getFullYear() === db.getFullYear()) {
      return `${da.getDate()} - ${db.getDate()} ${MONTHS_SHORT[da.getMonth()]}`;
    }
    return `${da.getDate()} ${MONTHS_SHORT[da.getMonth()]} - ${db.getDate()} ${MONTHS_SHORT[db.getMonth()]}`;
  };
  const dateMult = (isoStr) => {
    const dt = typeof isoStr === 'string' ? parseIso(isoStr) : parseIso(addDays('2026-12-27', Number(isoStr) || 0));
    const dow = dt.getDay(); // 0 Sun, 5 Fri, 6 Sat
    const mon = dt.getMonth(); // 0-11
    let m = 1.0;
    if (dow === 5 || dow === 0) m += 0.14;
    else if (dow === 6) m += 0.08;
    else if (dow === 2 || dow === 3) m -= 0.07;
    if (mon === 11 || mon === 0 || mon === 6) m += 0.12;
    else if (mon === 1 || mon === 9 || mon === 10) m -= 0.06;
    const h = ((dt.getFullYear() * 372 + mon * 31 + dt.getDate()) % 17 - 8) * 0.012;
    return Math.max(0.76, Math.min(1.42, m + h));
  };
  const buildStripDates = (centerIso) => {
    const arr = [];
    for (let i = -2; i <= 4; i++) {
      const iso = addDays(centerIso, i);
      arr.push({ iso, lbl: fmtShortDate(iso), mult: dateMult(iso) });
    }
    return arr;
  };

  // Legacy alias kept safe for any old reference
  const DATES = buildStripDates('2026-12-29');

  const T = {
    orig: 'CGK',
    dest: 'SIN',
    roundTrip: true,
    depDate: '2026-12-28',
    retDate: '2026-12-30',
    depDateIdx: 1,
    retDateIdx: 3,
    adults: 1,
    children: 0,
    infants: 0,
    cabinClass: 'Economy',
    homeTab: 'ow_rt', // 'ow_rt' | 'multi'
    recentSearch: { orig: 'CGK', dest: 'SIN', depDate: '2026-12-28', retDate: '2026-12-30', roundTrip: true },
    step: 0, // 0=search home, 1=depart, 2=return, 3=fare+protection, 4=passenger+checkout
    sort: 'cheapest',
    directOnly: false,
    bagOnly: false,
    airlineFilter: '',
    promoApplied: true,
    depFlight: null,
    retFlight: null,
    fareId: 'eco_flex',
    withProtection: false,
    showPriceSheet: false,
    showCalModal: false,
    calTab: 'calendar', // 'calendar' | 'table'
    calTarget: 'dep', // 'dep' | 'ret'
    calYear: 2026,
    calMonth: 11, // 0-indexed (11 = Dec)
    showPaxModal: false,
    payMethod: 'mybca',
    pickerMode: null, // 'orig' | 'dest'
    pickerQuery: '',
    pickerCont: 'Semua',
  };

  const haversineKm = (a, b) => {
    const R = 6371;
    const dLat = (b.lat - a.lat) * Math.PI / 180;
    const dLng = (b.lng - a.lng) * Math.PI / 180;
    const x = Math.sin(dLat/2)**2 + Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLng/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  };

  const rp = (n) => 'Rp' + Math.round(n).toLocaleString('en-US');
  const fmtDur = (min) => `${Math.floor(min/60)}h ${min%60}m`;
  const hashSeed = (s) => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h);
  };

  function getTerminal(code, isIntl) {
    if (code === 'CGK') return isIntl ? 'Terminal 3' : 'Terminal 2';
    if (code === 'SIN') return ['Terminal 1', 'Terminal 2', 'Terminal 3', 'Terminal 4'][hashSeed(code) % 4];
    if (code === 'KUL') return isIntl ? 'KLIA T1' : 'KLIA T2';
    if (code === 'HND') return isIntl ? 'Terminal 3' : 'Terminal 2';
    if (code === 'NRT') return 'Terminal 1';
    if (code === 'DXB') return 'Terminal 3';
    if (code === 'LHR') return 'Terminal 5';
    return 'Terminal ' + (1 + (hashSeed(code) % 3));
  }

  function buildFlights(origCode, destCode, dateIdx) {
    const a = AP_MAP[origCode] || AP_MAP['CGK'];
    const b = AP_MAP[destCode] || AP_MAP['SIN'];
    const dist = Math.max(180, haversineKm(a, b));
    const isIntl = a.country !== b.country;
    const baseMin = Math.round(dist / 780 * 60 + 38);
    const dMult = dateMult(dateIdx);
    // Realistic base fare scaled to distance
    const baseFare = Math.round((isIntl ? 950000 : 520000) + dist * (isIntl ? 1050 : 980));

    // Pick realistic airlines for this route
    let pool = AIRLINES.slice();
    if (!isIntl) pool = pool.filter(x => ['GA','8B','IP','ID','QG','JT'].includes(x.code));
    else if (dist < 2200) pool = pool.filter(x => ['8B','IP','ID','GA','SQ','TR','MH','AK','TG','VN'].includes(x.code));
    else if (dist < 6200) pool = pool.filter(x => ['GA','SQ','MH','TG','VN','CX','NH','JL','KE','EK','QR','QF','TR'].includes(x.code));
    else pool = pool.filter(x => ['SQ','EK','QR','EY','TK','LH','KL','AF','BA','NH','JL','KE','CX','GA','UA','DL','QF'].includes(x.code));
    if (!pool.length) pool = AIRLINES.slice(0, 8);

    const seed = hashSeed(`${origCode}-${destCode}-${dateIdx}`);
    const flights = [];
    const total = Math.min(10, Math.max(6, pool.length));
    for (let i = 0; i < total; i++) {
      const al = pool[(seed + i) % pool.length];
      const depH = [6, 7, 9, 11, 13, 15, 17, 19, 21, 23][i % 10];
      const depM = [5, 15, 20, 35, 40, 45, 55][(seed + i) % 7];
      const stops = (dist > 7800 && i % 3 === 1) ? 1 : (dist > 1400 && i === 4 ? 1 : 0);
      const durMin = baseMin + stops * (110 + ((seed + i) % 55)) + ((i % 3) * 5);
      const arrTotal = depH * 60 + depM + durMin;
      const dayPlus = Math.floor(arrTotal / 1440);
      const arrH = Math.floor((arrTotal % 1440) / 60);
      const arrM = arrTotal % 60;
      const pad = (x) => String(x).padStart(2, '0');
      const ac = al.fleet[(seed + i) % al.fleet.length];
      const priceRaw = baseFare * al.mult * dMult * (stops ? 0.88 : 1) * (0.94 + ((i * 7) % 13) * 0.014);
      const price = Math.round(priceRaw / 100) * 100;
      const fNum = `${al.code}-${100 + ((seed + i * 37) % 790)}`;
      flights.push({
        uid: `${origCode}_${destCode}_${dateIdx}_${i}`,
        airline: al,
        flightNo: fNum,
        aircraft: ac,
        orig: a, dest: b,
        origTerm: getTerminal(a.code, isIntl),
        destTerm: getTerminal(b.code, isIntl),
        depTime: `${pad(depH)}:${pad(depM)}`,
        arrTime: `${pad(arrH)}:${pad(arrM)}`,
        dayPlus,
        durMin,
        stops,
        bag: al.bag,
        price,
        save: Math.round(price * 0.008 + 8000),
        isRec: i === 0,
        isSale: i < 2 || dMult < 1,
        distKm: Math.round(dist),
        isIntl,
      });
    }
    if (T.directOnly) pool = null;
    return flights;
  }

  function filteredFlights(list) {
    let out = list.slice();
    if (T.directOnly) out = out.filter(f => f.stops === 0);
    if (T.bagOnly) out = out.filter(f => f.bag > 0);
    if (T.airlineFilter) out = out.filter(f => f.airline.code === T.airlineFilter);
    if (T.sort === 'cheapest') out.sort((a, b) => a.price - b.price);
    else if (T.sort === 'fastest') out.sort((a, b) => a.durMin - b.durMin);
    else out.sort((a, b) => a.depTime.localeCompare(b.depTime));
    return out;
  }

  function getSelectedFare() {
    return FARE_TIERS.find(f => f.id === T.fareId) || FARE_TIERS[0];
  }

  function calcTotal() {
    const depP = T.depFlight ? T.depFlight.price : 0;
    const retP = (T.roundTrip && T.retFlight) ? T.retFlight.price : 0;
    const base = depP + retP;
    const fare = getSelectedFare();
    const withFare = Math.round(base * fare.mult);
    const prot = T.withProtection ? Math.round(Math.max(195000, withFare * 0.18)) : 0;
    const disc = T.promoApplied ? Math.min(500000, Math.round(withFare * 0.05)) : 0;
    const total = Math.max(0, withFare + prot - disc);
    return { base, withFare, prot, disc, total, xp: Math.round(total * 0.015) };
  }

  function ensureOverlay() {
    let ov = document.getElementById('travelFlightOverlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'travelFlightOverlay';
      ov.className = 'hidden';
      document.body.appendChild(ov);
    }
    return ov;
  }

  function renderAirlineBadge(al) {
    return `<span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:5px;background:${al.color};color:#fff;font-size:8.5px;font-weight:900;flex-shrink:0;">${al.code}</span>`;
  }

  function renderFlightCard(f, picked, onClickCode, compact) {
    if (compact) {
      return `<div class="tvl-card ${picked ? 'is-picked' : ''}" onclick="${onClickCode}" style="padding:10px 10px;">
        <div class="flex items-center justify-between gap-1.5 min-w-0">
          <div class="text-left shrink-0">
            <div class="text-[14px] font-extrabold leading-tight text-slate-900">${f.depTime}</div>
            <div class="text-[9.5px] font-bold text-slate-500">${f.orig.code}</div>
          </div>
          <div class="flex-1 min-w-0 text-center px-1">
            <div class="text-[9px] font-semibold text-slate-500 leading-none">${fmtDur(f.durMin)}</div>
            <div class="flex items-center justify-center gap-0.5 my-1">
              <span class="flex-1 h-[1.5px] bg-slate-300 inline-block max-w-[44px]"></span>
              <span class="text-[8px] text-slate-400 leading-none">▸</span>
            </div>
            <div class="text-[8.5px] font-bold leading-none ${f.stops ? 'text-amber-600' : 'text-emerald-600'}">${f.stops ? f.stops + ' stop' : 'Direct'}</div>
          </div>
          <div class="text-right shrink-0">
            <div class="text-[14px] font-extrabold leading-tight text-slate-900 whitespace-nowrap">${f.arrTime}${f.dayPlus ? `<sup class="text-[8px] text-rose-600 ml-0.5">+${f.dayPlus}d</sup>` : ''}</div>
            <div class="text-[9.5px] font-bold text-slate-500">${f.dest.code}</div>
          </div>
        </div>
        <div class="flex items-baseline justify-between gap-1 mt-2 pt-1.5 border-t border-slate-100">
          <div class="text-[9px] font-bold text-emerald-600 truncate">${T.roundTrip ? 'Round-trip Combo' : 'One-way'}</div>
          <div class="text-right shrink-0">
            ${f.isSale ? `<div class="text-[8.5px] text-slate-400 line-through leading-none">${rp(Math.round(f.price * 1.12))}</div>` : ''}
            <div class="text-[13.5px] font-extrabold text-[#0070c0] leading-tight whitespace-nowrap">${rp(f.price)}</div>
          </div>
        </div>
        <div class="flex items-center justify-between gap-1.5 mt-1.5 min-w-0">
          <div class="flex items-center gap-1 min-w-0 flex-1">
            ${renderAirlineBadge(f.airline)}
            <span class="text-[10px] font-bold text-slate-700 truncate">${f.flightNo}</span>
          </div>
          <span class="text-[9.5px] font-bold whitespace-nowrap shrink-0 ${f.bag ? 'text-emerald-700' : 'text-slate-400'}">${f.bag ? `🧳 ${f.bag} kg` : 'No bag'}</span>
        </div>
        <div class="text-[9px] text-slate-500 truncate mt-0.5">${f.airline.name} • ${f.aircraft}</div>
        <div class="flex items-center gap-1 flex-wrap mt-1.5">
          ${f.isSale ? '<span class="tvl-badge is-sale" style="font-size:8.5px;padding:2px 6px;">Year End Sale!</span>' : ''}
          ${T.promoApplied ? '<span class="tvl-badge is-promo" style="font-size:8.5px;padding:2px 6px;">&apos;TERBANGYUK&apos;</span>' : ''}
        </div>
      </div>`;
    }
    return `<div class="tvl-card ${picked ? 'is-picked' : ''}" onclick="${onClickCode}">
      <div class="flex items-start justify-between gap-2 min-w-0">
        <div class="flex items-center gap-2 min-w-0">
          <div class="text-center shrink-0">
            <div class="text-[15px] font-extrabold leading-tight text-slate-900">${f.depTime}</div>
            <div class="text-[10px] font-bold text-slate-500">${f.orig.code}</div>
          </div>
          <div class="text-center px-1 shrink-0">
            <div class="text-[9.5px] font-semibold text-slate-500">${fmtDur(f.durMin)}</div>
            <div class="flex items-center gap-0.5 my-0.5">
              <span class="w-10 h-[1.5px] bg-slate-300 inline-block"></span>
              <span class="text-[8px] text-slate-400">▸</span>
            </div>
            <div class="text-[9px] font-bold ${f.stops ? 'text-amber-600' : 'text-emerald-600'}">${f.stops ? f.stops + ' stop' : 'Direct'}</div>
          </div>
          <div class="text-center shrink-0">
            <div class="text-[15px] font-extrabold leading-tight text-slate-900 whitespace-nowrap">${f.arrTime}${f.dayPlus ? `<sup class="text-[9px] text-rose-600 ml-0.5">+${f.dayPlus}d</sup>` : ''}</div>
            <div class="text-[10px] font-bold text-slate-500">${f.dest.code}</div>
          </div>
        </div>
        <div class="text-right shrink-0 min-w-0">
          ${f.isSale ? `<div class="text-[9.5px] text-slate-400 line-through">${rp(Math.round(f.price * 1.12))}</div>` : ''}
          <div class="text-[14px] font-extrabold text-[#0070c0] leading-tight whitespace-nowrap">${rp(f.price)}</div>
          <div class="text-[9px] font-bold text-emerald-600 mt-0.5">${T.roundTrip ? 'Round-trip Combo' : 'One-way'}</div>
        </div>
      </div>
      <div class="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-slate-100 min-w-0">
        <div class="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
          ${renderAirlineBadge(f.airline)}
          <div class="min-w-0 flex-1">
            <div class="text-[11px] font-bold text-slate-700 truncate">${f.airline.name} <span class="font-normal text-slate-500">• ${f.flightNo}</span></div>
            <div class="text-[9.5px] text-slate-500 truncate">${f.aircraft}</div>
          </div>
        </div>
        <span class="text-[10px] font-bold whitespace-nowrap shrink-0 ${f.bag ? 'text-emerald-700' : 'text-slate-400'}">${f.bag ? `🧳 ${f.bag} kg` : 'No bag'}</span>
      </div>
      <div class="flex items-center gap-1.5 flex-wrap mt-2">
        ${f.isRec ? '<span class="tvl-badge">Recommended</span>' : ''}
        ${f.isSale ? '<span class="tvl-badge is-sale">Year End Sale!</span>' : ''}
        ${T.promoApplied ? '<span class="tvl-badge is-promo">&apos;TERBANGYUK&apos; Only on App</span>' : ''}
      </div>
    </div>`;
  }

  function renderPickerSheet() {
    const q = (T.pickerQuery || '').trim().toLowerCase();
    const conts = ['Semua', 'Indonesia', 'Asia', 'Europe', 'Americas', 'Oceania', 'Africa'];
    let list = AIRPORTS;
    if (T.pickerCont === 'Indonesia') list = list.filter(a => a.country === 'Indonesia');
    else if (T.pickerCont !== 'Semua') list = list.filter(a => a.cont === T.pickerCont);
    if (q) {
      list = list.filter(a =>
        a.code.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q) ||
        a.region.toLowerCase().includes(q) ||
        a.country.toLowerCase().includes(q)
      );
    }
    const shown = list.slice(0, 60);
    return `<div class="tvl-sheet-backdrop" onclick="if(event.target===this)window.__tvlClosePicker()">
      <div class="tvl-sheet">
        <div class="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
          <div>
            <div class="text-[14px] font-extrabold text-slate-900">Pilih ${T.pickerMode === 'orig' ? 'Bandara Asal' : 'Destinasi Tujuan'}</div>
            <div class="text-[10.5px] text-slate-500">${AIRPORTS.length.toLocaleString('id-ID')} bandara &amp; kota asli seluruh dunia</div>
          </div>
          <button type="button" onclick="window.__tvlClosePicker()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-bold text-lg cursor-pointer">×</button>
        </div>
        <div class="px-3 py-2 border-b border-slate-100 space-y-2">
          <input type="text" id="tvlPickerInput" value="${T.pickerQuery.replace(/"/g, '&quot;')}" oninput="window.__tvlPickerSearch(this.value)" placeholder="Cari kota, bandara, IATA, daerah, negara..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-[12.5px] outline-none focus:border-[#0194f3]" />
          <div class="flex gap-1.5 overflow-x-auto pb-0.5" style="scrollbar-width:none;">
            ${conts.map(c => `<button type="button" onclick="window.__tvlPickerCont('${c}')" class="tvl-chip ${T.pickerCont === c ? 'is-on' : ''}">${c}</button>`).join('')}
          </div>
        </div>
        <div class="tvl-scroll divide-y divide-slate-100 px-3">
          ${shown.length ? shown.map(a => `<button type="button" onclick="window.__tvlPickAirport('${a.code}')" class="w-full py-2.5 px-1 text-left flex items-center justify-between gap-2 hover:bg-sky-50/70 cursor-pointer">
            <div class="min-w-0">
              <div class="text-[12.5px] font-extrabold text-slate-900 truncate">${a.city}, ${a.country}</div>
              <div class="text-[10.5px] text-slate-500 truncate">${a.name} • ${a.region}</div>
            </div>
            <span class="px-2 py-0.5 rounded-md bg-slate-100 text-[#0194f3] font-mono-id text-[11px] font-black shrink-0">${a.code}</span>
          </button>`).join('') : '<div class="py-10 text-center text-[12px] text-slate-400">Bandara tidak ditemukan.</div>'}
          ${list.length > 60 ? `<div class="py-3 text-center text-[10.5px] text-slate-400">Menampilkan 60 dari ${list.length} hasil — ketik nama kota/IATA untuk mempersempit.</div>` : ''}
        </div>
      </div>
    </div>`;
  }

  function render() {
    const ov = ensureOverlay();
    const orig = AP_MAP[T.orig] || AP_MAP['CGK'];
    const dest = AP_MAP[T.dest] || AP_MAP['SIN'];
    const isIntl = orig.country !== dest.country;
    const hasPassport = (typeof state !== 'undefined' && state && (state.hasPassport || (state.diaspora && state.diaspora.documents && state.diaspora.documents.paspor && state.diaspora.documents.paspor.owned)));

    const stripDates = buildStripDates(T.step === 2 ? T.retDate : T.depDate);
    const depAll = buildFlights(T.orig, T.dest, T.depDate);
    const depList = filteredFlights(depAll);
    const retAll = T.roundTrip ? buildFlights(T.dest, T.orig, T.retDate) : [];
    const retList = filteredFlights(retAll);
    const airlineOpts = [...new Map(depAll.map(f => [f.airline.code, f.airline])).values()];

    let body = '';

    // HEADER
    const routeHeader = `
      <div class="tvl-header">
        <div class="flex items-center justify-between gap-2 pb-2">
          <div class="flex items-center gap-2 min-w-0">
            <button type="button" onclick="window.__tvlBack()" class="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center text-white text-lg font-bold cursor-pointer">←</button>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 text-[13.5px] font-extrabold truncate">
                <button type="button" onclick="window.__tvlOpenPicker('orig')" class="hover:underline cursor-pointer">${orig.city} (${orig.code})</button>
                <button type="button" onclick="window.__tvlSwapRoute()" title="Tukar rute" class="text-[12px] px-1 rounded bg-white/15 cursor-pointer">${T.roundTrip ? '⇄' : '→'}</button>
                <button type="button" onclick="window.__tvlOpenPicker('dest')" class="hover:underline cursor-pointer">${dest.city} (${dest.code})</button>
              </div>
              <div class="text-[10px] text-white/85 truncate">${AIRPORTS.length.toLocaleString('id-ID')} bandara • ${isIntl ? 'Internasional' : 'Domestik'} • ${T.roundTrip ? 'Pulang-Pergi' : 'Sekali Jalan'}</div>
            </div>
          </div>
          <button type="button" onclick="window.__tvlToggleTrip()" class="px-2.5 py-1 rounded-full bg-white/20 text-[10px] font-bold text-white cursor-pointer shrink-0">${T.roundTrip ? 'PP' : '1 Arah'}</button>
        </div>
        ${(T.step === 1 || T.step === 2) ? `
          <div class="flex items-center gap-2 text-[11px] font-bold pb-1">
            <span class="px-1.5 py-0.5 rounded bg-white text-[#0194f3] text-[10px] font-black">${T.step}</span>
            <span>${T.step === 1 ? 'Select departure flight' : 'Select return flight'}</span>
          </div>
          <div class="tvl-date-strip">
            ${stripDates.map((d) => {
              const active = (T.step === 1 ? T.depDate : T.retDate) === d.iso;
              const minP = Math.round(((depAll[0]?.price || 1500000) / dateMult(T.depDate)) * d.mult);
              return `<button type="button" onclick="window.__tvlSetDateIso('${d.iso}')" class="tvl-date-tab ${active ? 'is-active' : ''}">
                <div>${d.lbl}</div>
                <div class="font-bold mt-0.5">${rp(minP)}</div>
              </button>`;
            }).join('')}
            <button type="button" onclick="window.__tvlOpenCal('${T.step === 1 ? 'dep' : 'ret'}')" class="tvl-date-tab" style="min-width:56px;">
              <div>📅</div>
              <div class="font-bold mt-0.5">Ubah</div>
            </button>
          </div>
        ` : ''}
      </div>
    `;

    // STEP 0: Traveloka Flight Search Home (Free Dates + Route + Pax + Cabin)
    if (T.step === 0) {
      const paxTotal = T.adults + T.children + T.infants;
      const baseEst = Math.max(550000, Math.round(((orig.country !== dest.country ? 950000 : 520000) + haversineKm(orig, dest) * (orig.country !== dest.country ? 1050 : 980)) * 0.85));
      const picks = [
        { code: 'KUL', city: 'Kuala Lumpur', date: addDays(T.depDate, 14), price: 860600, tag: 'Top #1', img: '🏙️' },
        { code: 'SIN', city: 'Singapore', date: addDays(T.depDate, 9), price: 882200, tag: '#2', img: '🦁' },
        { code: 'DPS', city: 'Bali / Denpasar', date: addDays(T.depDate, 9), price: 895300, tag: '#3', img: '🏖️' },
        { code: 'HND', city: 'Tokyo', date: addDays(T.depDate, 21), price: 5420000, tag: '#4', img: '🗼' },
      ];
      body = `<div class="tvl-scroll pb-8" style="background:#f4f7fb;">
        <div class="tvl-home-hero">
          <div class="flex items-center justify-between">
            <button type="button" onclick="window.closeTravelFlightApp()" class="w-8 h-8 rounded-full bg-white text-slate-800 flex items-center justify-center text-base font-black shadow cursor-pointer">←</button>
            <span class="text-[11px] font-black bg-white/25 backdrop-blur px-2.5 py-1 rounded-full">1.060+ Bandara Asli</span>
            <button type="button" onclick="window.__tvlOpenCal('dep')" class="w-8 h-8 rounded-full bg-white text-[#0194f3] flex items-center justify-center text-sm font-black shadow cursor-pointer" title="Pilih Tanggal">📅</button>
          </div>
          <div class="mt-3 flex items-center justify-between gap-2">
            <div>
              <div class="text-[22px] font-black leading-none tracking-tight drop-shadow-sm">YEAR END SALE</div>
              <div class="inline-block mt-1.5 bg-white/95 text-[#0070c0] text-[9.5px] font-black px-2 py-0.5 rounded-full">25 DES 2026 - 3 JAN 2027 • DISKON 26%</div>
            </div>
            <div class="bg-[#1e3a8a]/85 border border-white/30 rounded-xl px-2.5 py-1.5 text-center shrink-0 shadow">
              <div class="text-[8.5px] font-bold text-amber-300 uppercase">Tiket Pesawat</div>
              <div class="text-[14px] font-black leading-tight">26rb+</div>
            </div>
          </div>
        </div>

        <div class="tvl-search-card">
          <div class="tvl-home-tabs">
            <div class="tvl-home-tab ${T.homeTab === 'ow_rt' ? 'is-active' : ''}" onclick="window.__tvlSetHomeTab('ow_rt')">One-way / Round-trip</div>
            <div class="tvl-home-tab ${T.homeTab === 'multi' ? 'is-active' : ''}" onclick="window.__tvlSetHomeTab('multi')">Multi-city</div>
          </div>

          <div class="relative">
            <div class="tvl-field-row" onclick="window.__tvlOpenPicker('orig')">
              <span class="text-[17px] w-6 text-center shrink-0">🛫</span>
              <div class="min-w-0 flex-1">
                <div class="text-[9.5px] font-semibold text-slate-400">From</div>
                <div class="text-[13.5px] font-extrabold text-slate-900 truncate">${orig.city} (${orig.code})</div>
              </div>
            </div>
            <div class="tvl-field-row" onclick="window.__tvlOpenPicker('dest')">
              <span class="text-[17px] w-6 text-center shrink-0">🛬</span>
              <div class="min-w-0 flex-1">
                <div class="text-[9.5px] font-semibold text-slate-400">To</div>
                <div class="text-[13.5px] font-extrabold text-slate-900 truncate">${dest.city} (${dest.code})</div>
              </div>
            </div>
            <button type="button" onclick="window.__tvlSwapRoute()" class="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#f1f5f9] border border-slate-200 text-[#0194f3] font-black text-sm flex items-center justify-center shadow-sm cursor-pointer">⇅</button>
          </div>

          <div class="flex items-stretch border-b border-[#eef2f6]">
            <div class="flex-1 min-w-0 flex items-center gap-2 px-3 py-2.5 cursor-pointer hover:bg-slate-50" onclick="window.__tvlOpenCal('dep')">
              <span class="text-[16px] shrink-0">📅</span>
              <div class="min-w-0">
                <div class="text-[9.5px] font-semibold text-slate-400">${fmtDayName(T.depDate)}</div>
                <div class="text-[12.5px] font-extrabold text-slate-900 truncate">${fmtFullDate(T.depDate)}</div>
              </div>
            </div>
            <div class="w-[1px] bg-[#eef2f6] my-2"></div>
            ${T.roundTrip ? `
              <div class="flex-1 min-w-0 flex items-center justify-between gap-1 px-2.5 py-2.5 cursor-pointer hover:bg-slate-50" onclick="window.__tvlOpenCal('ret')">
                <div class="min-w-0">
                  <div class="text-[9.5px] font-semibold text-slate-400">${fmtDayName(T.retDate)}</div>
                  <div class="text-[12.5px] font-extrabold text-slate-900 truncate">${fmtFullDate(T.retDate)}</div>
                </div>
                <button type="button" onclick="event.stopPropagation(); window.__tvlClearReturn()" class="w-5 h-5 rounded-full bg-sky-100 text-[#0194f3] text-[11px] font-black flex items-center justify-center shrink-0 cursor-pointer" title="Ubah ke Sekali Jalan">×</button>
              </div>
            ` : `
              <div class="flex-1 min-w-0 flex items-center justify-center gap-1.5 px-2.5 py-2.5 cursor-pointer hover:bg-slate-50" onclick="window.__tvlEnableReturn()">
                <span class="text-[11px] font-extrabold text-[#0194f3]">+ Round-trip</span>
              </div>
            `}
          </div>

          <div class="flex items-stretch border-b border-[#eef2f6]">
            <div class="flex-1 flex items-center gap-2 px-3 py-2.5 cursor-pointer hover:bg-slate-50" onclick="window.__tvlTogglePaxModal()">
              <span class="text-[15px]">👤</span>
              <span class="text-[12.5px] font-extrabold text-slate-900">${T.adults}</span>
              <span class="text-[14px] text-slate-500">🧒</span>
              <span class="text-[12.5px] font-extrabold text-slate-900">${T.children}</span>
              <span class="text-[14px] text-slate-500">👶</span>
              <span class="text-[12.5px] font-extrabold text-slate-900">${T.infants}</span>
            </div>
            <div class="w-[1px] bg-[#eef2f6] my-2"></div>
            <div class="flex-1 flex items-center gap-2 px-3 py-2.5 min-w-0">
              <span class="text-[15px] shrink-0">💺</span>
              <select onchange="window.__tvlSetCabin(this.value)" class="w-full bg-transparent text-[12px] font-extrabold text-slate-900 outline-none cursor-pointer truncate">
                ${['Economy','Premium Economy','Business','First Class'].map(c => `<option value="${c}" ${T.cabinClass === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="p-3">
            <button type="button" onclick="window.__tvlDoSearch()" class="w-full py-3 rounded-full bg-[#0194f3] hover:bg-[#0082d6] text-white text-[14.5px] font-black shadow-md active:scale-[0.98] transition-transform cursor-pointer">Search</button>
            ${T.recentSearch ? `
              <div class="flex items-center gap-2 mt-2.5">
                <button type="button" onclick="window.__tvlApplyRecent()" class="flex-1 min-w-0 text-left px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-sky-50 cursor-pointer">
                  <div class="text-[11px] font-extrabold text-slate-800 truncate">${(AP_MAP[T.recentSearch.orig]?.city || T.recentSearch.orig)} ${T.recentSearch.roundTrip ? '⇄' : '→'} ${(AP_MAP[T.recentSearch.dest]?.city || T.recentSearch.dest)} • ${fmtCompactRange(T.recentSearch.depDate, T.recentSearch.retDate, T.recentSearch.roundTrip)}</div>
                  <div class="text-[9.5px] text-slate-500">Tap to see price • ${paxTotal} pax • ${T.cabinClass}</div>
                </button>
                <button type="button" onclick="window.__tvlClearRecent()" class="w-10 h-10 rounded-xl border border-slate-200 bg-white text-[#0194f3] text-base flex items-center justify-center shrink-0 cursor-pointer" title="Hapus riwayat">🗑</button>
              </div>
            ` : ''}
          </div>
        </div>

        <div class="mx-3 mt-3 rounded-2xl bg-gradient-to-r from-[#fbf5e6] to-[#f4ead1] border border-[#ead9b0] px-3 py-2.5 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-[11.5px] font-extrabold text-[#5c471b]">Elevated journey, priority service</div>
            <div class="text-[10px] text-[#7c6430]">Fly better with Business &amp; First Class</div>
          </div>
          <button type="button" onclick="window.__tvlSetCabin('Business'); window.__tvlDoSearch();" class="px-3 py-1.5 rounded-full bg-[#a88938] text-white text-[10.5px] font-black shrink-0 cursor-pointer">Explore</button>
        </div>

        <div class="mx-3 mt-3 rounded-2xl bg-gradient-to-br from-[#dbeafe] via-[#eff6ff] to-[#f0f9ff] border border-sky-200 p-3">
          <div class="flex items-center justify-between mb-2">
            <div>
              <div class="text-[10px] text-slate-500 font-semibold">From ${orig.city}</div>
              <div class="text-[14px] font-black text-slate-900">Top picks for you</div>
            </div>
            <span class="text-[11px] font-bold text-[#0194f3]">Est. mulai ${rp(baseEst)}</span>
          </div>
          <div class="bg-white rounded-xl p-2.5 border border-sky-100 space-y-2">
            <div class="text-[11.5px] font-extrabold text-slate-700">Cheap flights</div>
            ${picks.map(p => `
              <div class="flex items-center justify-between gap-2 p-1.5 rounded-xl hover:bg-sky-50 cursor-pointer" onclick="window.__tvlQuickPick('${p.code}', '${p.date}')">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="w-11 h-11 rounded-lg bg-gradient-to-br from-sky-100 to-blue-200 flex flex-col items-center justify-center shrink-0 relative">
                    <span class="text-[18px] leading-none">${p.img}</span>
                    <span class="absolute -top-1 -left-1 text-[7.5px] font-black px-1.5 py-0.5 rounded bg-emerald-300 text-slate-900">${p.tag}</span>
                  </div>
                  <div class="min-w-0">
                    <div class="text-[12.5px] font-extrabold text-slate-900 truncate">${p.city}</div>
                    <div class="text-[10px] text-slate-500">${fmtFullDate(p.date)}</div>
                  </div>
                </div>
                <div class="text-[12.5px] font-extrabold text-[#0070c0] whitespace-nowrap shrink-0">${rp(p.price)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>`;
    }

    // STEP 1 & 2
    else if (T.step === 1 || T.step === 2) {
      const filterBar = `<div class="tvl-chip-bar">
        <button type="button" onclick="window.__tvlCycleSort()" class="tvl-chip is-on">↕ ${T.sort === 'cheapest' ? 'Cheapest' : T.sort === 'fastest' ? 'Fastest' : 'Earliest'} ▾</button>
        <button type="button" onclick="window.__tvlToggleDirect()" class="tvl-chip ${T.directOnly ? 'is-on' : ''}">Direct</button>
        <button type="button" onclick="window.__tvlToggleBag()" class="tvl-chip ${T.bagOnly ? 'is-on' : ''}">Baggage</button>
        <select onchange="window.__tvlSetAirline(this.value)" class="tvl-chip cursor-pointer outline-none">
          <option value="">All Airlines</option>
          ${airlineOpts.map(a => `<option value="${a.code}" ${T.airlineFilter === a.code ? 'selected' : ''}>${a.name}</option>`).join('')}
        </select>
      </div>`;

      const promoBanner = `<div class="mx-3 mt-2.5 rounded-xl bg-gradient-to-r from-[#0284c7] to-[#0ea5e9] text-white px-3 py-2 flex items-center justify-between gap-2 shadow-sm">
        <div>
          <div class="text-[9.5px] font-black tracking-wide uppercase text-amber-300">YEAR END SALE</div>
          <div class="text-[12.5px] font-extrabold leading-tight">Diskon s.d. Rp500rb • TERBANGYUK</div>
        </div>
        <button type="button" onclick="window.__tvlTogglePromo()" class="px-2.5 py-1 rounded-full text-[10px] font-black cursor-pointer ${T.promoApplied ? 'bg-amber-300 text-slate-900' : 'bg-white/25 text-white'}">${T.promoApplied ? 'AKTIF ✓' : 'PAKAI'}</button>
      </div>`;

      if (T.step === 1) {
        body = `${routeHeader}${filterBar}
          <div class="tvl-scroll pb-6">
            ${promoBanner}
            <div class="px-3 pt-2.5 space-y-2.5">
              ${depList.length ? depList.map(f => renderFlightCard(f, T.depFlight && T.depFlight.uid === f.uid, `window.__tvlPickDep('${f.uid}')`)).join('') : '<div class="tvl-card text-center text-[12px] text-slate-500 py-8">Tidak ada jadwal sesuai filter.</div>'}
            </div>
          </div>`;
      } else {
        body = `${routeHeader}
          <div class="tvl-split-rail">
            <div class="tvl-left-rail">
              <div class="text-[8.5px] font-extrabold text-[#0070c0] uppercase px-0.5 mb-1 leading-tight">1 Depart<br>${fmtShortDate(T.depDate)}</div>
              ${depAll.slice(0, 6).map(f => `<div class="tvl-rail-item ${T.depFlight && T.depFlight.uid === f.uid ? 'is-active' : ''}" onclick="window.__tvlSwitchDep('${f.uid}')">
                <div class="font-extrabold text-slate-900 leading-tight">${f.depTime}</div>
                <div class="text-[9px] text-slate-500 leading-tight">${f.arrTime}${f.dayPlus ? `+${f.dayPlus}d` : ''}</div>
                <div class="mt-1 flex items-center gap-1">${renderAirlineBadge(f.airline)}<span class="text-[8.5px] font-bold text-slate-600 truncate">${f.airline.code}</span></div>
                <div class="text-[9px] font-extrabold text-[#0070c0] mt-0.5 truncate">${rp(f.price)}</div>
              </div>`).join('')}
            </div>
            <div class="flex flex-col min-w-0 h-full overflow-hidden">
              ${filterBar}
              <div class="tvl-scroll p-2 space-y-2 pb-6">
                <div class="rounded-lg bg-sky-50 border border-sky-200 px-2.5 py-1.5 text-[10px] text-slate-700">Pilih jadwal pulang untuk combo <strong>Round-trip</strong> terbaik.</div>
                ${retList.length ? retList.map(f => renderFlightCard(f, T.retFlight && T.retFlight.uid === f.uid, `window.__tvlPickRet('${f.uid}')`, true)).join('') : '<div class="tvl-card text-center text-[12px] text-slate-500 py-8">Tidak ada jadwal pulang sesuai filter.</div>'}
              </div>
            </div>
          </div>`;
      }
    }

    // STEP 3: FARE TIERS & PROTECTION (IMG_1901 - IMG_1902)
    else if (T.step === 3 && T.depFlight) {
      const calc = calcTotal();
      body = `<div class="tvl-header pb-3">
        <div class="flex items-center justify-between gap-2">
          <button type="button" onclick="window.__tvlBack()" class="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center text-white text-lg font-bold cursor-pointer">←</button>
          <div class="text-[13.5px] font-extrabold truncate">${orig.city} ${T.roundTrip ? '⇄' : '→'} ${dest.city}</div>
          <span class="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-full">Step 3/4</span>
        </div>
      </div>
      <div class="tvl-scroll p-3 space-y-3 pb-6">
        <div class="tvl-card">
          <div class="text-[11px] font-bold text-slate-500 mb-1.5">Depart • ${fmtShortDate(T.depDate)} • ${fmtDur(T.depFlight.durMin)}</div>
          <div class="space-y-1 text-[12px]">
            <div><strong>${T.depFlight.depTime}</strong> • ${T.depFlight.orig.code} ${T.depFlight.orig.name} <strong>${T.depFlight.origTerm}</strong></div>
            <div class="pl-3 border-l-2 border-sky-400 py-1 text-[11px] text-slate-600 flex items-center gap-1.5">${renderAirlineBadge(T.depFlight.airline)} <span>${T.depFlight.airline.name} ${T.depFlight.flightNo} | <strong>${T.depFlight.aircraft}</strong></span></div>
            <div><strong>${T.depFlight.arrTime}</strong> • ${T.depFlight.dest.code} ${T.depFlight.dest.name} <strong>${T.depFlight.destTerm}</strong></div>
          </div>
          ${(T.roundTrip && T.retFlight) ? `<div class="mt-3 pt-3 border-t border-slate-100">
            <div class="text-[11px] font-bold text-slate-500 mb-1.5">Return • ${fmtShortDate(T.retDate)} • ${fmtDur(T.retFlight.durMin)}</div>
            <div class="space-y-1 text-[12px]">
              <div><strong>${T.retFlight.depTime}</strong> • ${T.retFlight.orig.code} ${T.retFlight.orig.name} <strong>${T.retFlight.origTerm}</strong></div>
              <div class="pl-3 border-l-2 border-sky-400 py-1 text-[11px] text-slate-600 flex items-center gap-1.5">${renderAirlineBadge(T.retFlight.airline)} <span>${T.retFlight.airline.name} ${T.retFlight.flightNo} | <strong>${T.retFlight.aircraft}</strong></span></div>
              <div><strong>${T.retFlight.arrTime}</strong> • ${T.retFlight.dest.code} ${T.retFlight.dest.name} <strong>${T.retFlight.destTerm}</strong></div>
            </div>
          </div>` : ''}
        </div>

        <div class="text-[12.5px] font-extrabold text-slate-900 px-0.5">Pilih Jenis Tiket &amp; Kelas Kabin</div>
        ${FARE_TIERS.map(ft => {
          const tierPrice = Math.round(calc.base * ft.mult);
          const isSel = T.fareId === ft.id;
          const bagKg = Math.max(T.depFlight.bag, ft.id === 'business' ? 35 : ft.id === 'first' ? 45 : ft.id === 'prem_eco' ? 30 : T.depFlight.bag);
          return `<div class="tvl-card ${isSel ? 'is-picked' : ''}" onclick="window.__tvlPickFare('${ft.id}')">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="text-[13.5px] font-extrabold text-slate-900">${ft.name}</div>
                <div class="text-[15px] font-extrabold text-[#0070c0] mt-0.5">${rp(tierPrice)}</div>
              </div>
              <span class="px-3.5 py-1.5 rounded-full text-[11.5px] font-extrabold ${isSel ? 'bg-[#0194f3] text-white' : 'bg-sky-50 text-[#0194f3]'}">${isSel ? 'Selected ✓' : 'Select'}</span>
            </div>
            <div class="mt-2 space-y-1 text-[11px] text-slate-600">
              <div>• Cabin baggage <strong>${ft.cabin} kg</strong></div>
              <div>• Checked baggage <strong>${bagKg} kg</strong></div>
              <div>• ${ft.resch} • ${ft.refund}</div>
              <div>• E-ticket issued up to 2 hours after payment</div>
            </div>
          </div>`;
        }).join('')}

        <div class="tvl-card bg-emerald-50/60 border-emerald-200">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="text-[12.5px] font-extrabold text-emerald-900">With Travel Protection</div>
              <div class="text-[10.5px] text-emerald-800 mt-0.5">✓ 50% refund dari harga tiket asli<br/>✓ Asuransi delay, bagasi &amp; kecelakaan</div>
            </div>
            <button type="button" onclick="window.__tvlToggleProt()" class="px-3 py-1.5 rounded-full text-[11px] font-extrabold cursor-pointer ${T.withProtection ? 'bg-emerald-600 text-white' : 'bg-white border border-emerald-300 text-emerald-800'}">${T.withProtection ? 'AKTIF ✓' : '+ Tambah'}</button>
          </div>
        </div>
      </div>
      <div class="tvl-footer flex items-center justify-between gap-3">
        <div>
          <div class="text-[10px] text-slate-500">Total (${getSelectedFare().name})</div>
          <div class="text-[16px] font-extrabold text-[#0070c0]">${rp(calc.total)}</div>
        </div>
        <button type="button" onclick="window.__tvlGoCheckout()" class="px-5 py-2.5 rounded-full bg-[#0194f3] text-white font-extrabold text-[13px] cursor-pointer">Lanjut →</button>
      </div>`;
    }

    // STEP 4: PASSENGER INFO + PRICE DETAILS SHEET (IMG_1903 - IMG_1905)
    else if (T.step === 4 && T.depFlight) {
      const calc = calcTotal();
      const paxName = (typeof state !== 'undefined' && state && state.name) ? state.name : 'Warga Negara Indonesia';
      const fare = getSelectedFare();
      const bagKg = Math.max(T.depFlight.bag, fare.id === 'business' ? 35 : fare.id === 'first' ? 45 : fare.id === 'prem_eco' ? 30 : T.depFlight.bag);
      body = `<div class="tvl-header pb-3">
        <div class="flex items-center justify-between gap-2">
          <button type="button" onclick="window.__tvlBack()" class="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center text-white text-lg font-bold cursor-pointer">←</button>
          <div class="text-[14px] font-extrabold">Add Passenger Info</div>
          <span class="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-full">Step 4/4</span>
        </div>
      </div>
      <div class="tvl-scroll p-3 space-y-3 pb-6">
        ${(isIntl && !hasPassport) ? '<div class="rounded-xl bg-amber-50 border border-amber-300 px-3 py-2 text-[11px] text-amber-900">⚠️ <strong>Paspor RI belum aktif.</strong> Urus paspor di menu Imigrasi/Diaspora sebelum terbang internasional.</div>' : ''}
        <div class="tvl-card">
          <div class="text-[13px] font-extrabold text-slate-900">${orig.city} (${orig.code}) ${T.roundTrip ? '⇄' : '→'} ${dest.city} (${dest.code})</div>
          <div class="text-[11px] text-slate-600 mt-1">Depart: <strong>${fmtShortDate(T.depDate)}</strong> • ${T.depFlight.depTime} - ${T.depFlight.arrTime} • ${T.depFlight.airline.name}</div>
          ${(T.roundTrip && T.retFlight) ? `<div class="text-[11px] text-slate-600 mt-0.5">Return: <strong>${fmtShortDate(T.retDate)}</strong> • ${T.retFlight.depTime} - ${T.retFlight.arrTime} • ${T.retFlight.airline.name}</div>` : ''}
        </div>
        <div class="tvl-card">
          <div class="text-[12.5px] font-extrabold text-slate-900 mb-1.5">Passengers (1 Adult)</div>
          <div class="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 flex items-center justify-between">
            <div>
              <div class="text-[12.5px] font-extrabold text-slate-900">${paxName}</div>
              <div class="text-[10px] text-emerald-600 font-bold">Data terverifikasi • KTP/Paspor</div>
            </div>
            <span class="text-[10px] font-bold text-[#0194f3]">✓</span>
          </div>
        </div>
        <div class="tvl-card">
          <div class="text-[12.5px] font-extrabold text-slate-900 mb-1.5">Baggage</div>
          <div class="text-[11.5px] text-slate-700 space-y-1">
            <div>🧳 <strong>Cabin baggage:</strong> ${fare.cabin} kg per person (35 × 56 × 23 cm)</div>
            <div>🧳 <strong>Checked baggage:</strong> ${bagKg} kg per person</div>
          </div>
        </div>
        <div class="rounded-xl bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-200 px-3 py-2.5">
          <div class="text-[12px] font-extrabold text-slate-900">Flyer Deals - Up to 25% off hotel</div>
          <div class="text-[10.5px] text-slate-600 mt-0.5">✓ Extra Rp700.000 Savings • Free hotel cancellation</div>
        </div>
      </div>
      <div class="tvl-footer space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <button type="button" onclick="window.__tvlTogglePriceSheet()" class="text-left cursor-pointer">
            <div class="text-[10px] text-slate-500">Total (1 adult) <span class="underline text-[#0194f3]">ⓘ Price details</span></div>
            <div class="text-[16px] font-extrabold text-[#0070c0]">${rp(calc.total)}</div>
          </button>
          <button type="button" onclick="window.__tvlOpenCheckout()" class="px-6 py-2.5 rounded-full bg-[#0194f3] text-white font-extrabold text-[13px] cursor-pointer active:scale-95 transition-transform">Continue</button>
        </div>
        <div class="text-[10.5px] font-bold text-amber-700">★ Earn ${calc.xp.toLocaleString('en-US')} Priority XP</div>
      </div>
      ${T.showPriceSheet ? `<div class="tvl-sheet-backdrop" onclick="if(event.target===this)window.__tvlTogglePriceSheet()">
        <div class="tvl-sheet p-4 space-y-2.5">
          <div class="flex items-center justify-between border-b border-slate-100 pb-2">
            <div>
              <div class="text-[14px] font-extrabold text-slate-900">Price details</div>
              <div class="text-[10.5px] text-slate-500">Inclusive of all fares and taxes</div>
            </div>
            <button type="button" onclick="window.__tvlTogglePriceSheet()" class="w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-bold cursor-pointer">×</button>
          </div>
          <div class="text-[12px] space-y-1.5">
            <div class="flex justify-between"><span>${T.depFlight.airline.name} (${fare.name}) ×1</span><strong>${rp(calc.withFare)}</strong></div>
            ${calc.prot ? `<div class="flex justify-between text-emerald-700"><span>Travel Protection</span><strong>+${rp(calc.prot)}</strong></div>` : ''}
            ${calc.disc ? `<div class="flex justify-between text-rose-600"><span>Promo 'TERBANGYUK'</span><strong>-${rp(calc.disc)}</strong></div>` : ''}
            <div class="flex justify-between pt-2 border-t border-slate-200 text-[14px] font-extrabold text-[#0070c0]"><span>Total</span><span>${rp(calc.total)}</span></div>
          </div>
        </div>
      </div>` : ''}`;
    }

    // Calendar & Price Table Modal (Free Date Picker for ANY Month/Year!)
    let calModalHtml = '';
    if (T.showCalModal) {
      const y = T.calYear, m0 = T.calMonth;
      const firstDow = new Date(y, m0, 1).getDay();
      const daysInMonth = new Date(y, m0 + 1, 0).getDate();
      const baseCalFare = Math.max(520000, Math.round(((orig.country !== dest.country ? 950000 : 520000) + haversineKm(orig, dest) * (orig.country !== dest.country ? 1050 : 980)) * (T.roundTrip ? 1.85 : 1.0)));
      const cells = [];
      for (let i = 0; i < firstDow; i++) cells.push('<div></div>');
      let minCalPrice = Infinity;
      const dayPrices = [];
      for (let d = 1; d <= daysInMonth; d++) {
        const iso = isoDate(y, m0, d);
        const p = Math.round(baseCalFare * dateMult(iso) / 1000);
        dayPrices.push(p);
        if (p < minCalPrice) minCalPrice = p;
      }
      for (let d = 1; d <= daysInMonth; d++) {
        const iso = isoDate(y, m0, d);
        const p = dayPrices[d - 1];
        const isDep = iso === T.depDate;
        const isRet = T.roundTrip && iso === T.retDate;
        const inRange = T.roundTrip && iso > T.depDate && iso < T.retDate;
        const isLow = p <= minCalPrice * 1.05;
        cells.push(`<div class="tvl-cal-cell ${isDep || isRet ? 'is-sel' : inRange ? 'is-range' : ''}" onclick="window.__tvlCalPick('${iso}')">
          <div class="tvl-cal-d text-[12.5px] font-extrabold leading-tight">${d}</div>
          <div class="tvl-cal-p text-[8.5px] font-semibold mt-0.5 ${isLow ? 'text-emerald-600' : 'text-slate-400'}">${p.toLocaleString('id-ID')}</div>
        </div>`);
      }

      // Price Table 5x5 matrix around current depDate/retDate
      const depCols = [0,1,2,3,4].map(i => addDays(T.depDate, i - 1));
      const retRows = [1,2,3,4,5].map(i => addDays(T.depDate, i));
      let minTblP = Infinity;
      for (const rc of retRows) for (const dc of depCols) if (rc >= dc) {
        const pv = Math.round(baseCalFare * (dateMult(dc) + dateMult(rc)) / 2 / 1000);
        if (pv < minTblP) minTblP = pv;
      }

      calModalHtml = `<div class="tvl-cal-overlay">
        <div class="flex items-center justify-between px-3 py-3 border-b border-slate-200 bg-white shrink-0">
          <div class="flex items-center gap-2.5">
            <button type="button" onclick="window.__tvlCloseCal()" class="w-8 h-8 rounded-full hover:bg-slate-100 text-lg font-bold text-slate-700 cursor-pointer">×</button>
            <div class="text-[15px] font-black text-slate-900">Select date</div>
          </div>
          <span class="text-[10.5px] font-bold text-slate-500">Bebas pilih tanggal</span>
        </div>
        <div class="tvl-home-tabs shrink-0">
          <div class="tvl-home-tab ${T.calTab === 'calendar' ? 'is-active' : ''}" onclick="window.__tvlSetCalTab('calendar')">📅 Calendar</div>
          <div class="tvl-home-tab ${T.calTab === 'table' ? 'is-active' : ''}" onclick="window.__tvlSetCalTab('table')">⊞ Price Table</div>
        </div>
        <div class="grid grid-cols-2 gap-2 px-3 py-2.5 bg-slate-50 border-b border-slate-200 shrink-0">
          <button type="button" onclick="window.__tvlCalTarget('dep')" class="text-left px-2.5 py-2 rounded-xl border ${T.calTarget === 'dep' ? 'border-[#0194f3] bg-white ring-1 ring-[#0194f3]' : 'border-slate-200 bg-white'} cursor-pointer">
            <div class="text-[9.5px] font-bold text-slate-500">Departure</div>
            <div class="text-[11.5px] font-extrabold text-slate-900 truncate">${fmtShortDate(T.depDate)} ${parseIso(T.depDate).getFullYear()}</div>
          </button>
          <button type="button" onclick="window.__tvlCalTarget('ret')" class="text-left px-2.5 py-2 rounded-xl border ${T.roundTrip && T.calTarget === 'ret' ? 'border-[#0194f3] bg-white ring-1 ring-[#0194f3]' : 'border-slate-200 bg-white'} cursor-pointer">
            <div class="text-[9.5px] font-bold text-slate-500">Return</div>
            <div class="text-[11.5px] font-extrabold text-slate-900 truncate">${T.roundTrip ? `${fmtShortDate(T.retDate)} ${parseIso(T.retDate).getFullYear()}` : 'Sekali Jalan'}</div>
          </button>
        </div>
        ${T.calTab === 'calendar' ? `
          <div class="tvl-scroll p-3">
            <div class="flex items-center justify-between gap-2 mb-3">
              <div class="text-[15px] font-black text-[#0f2942]">${MONTHS_FULL[m0]} ${y}</div>
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="window.__tvlCalMove(-1)" class="w-8 h-8 rounded-full bg-sky-50 text-[#0194f3] font-black text-base cursor-pointer">‹</button>
                <button type="button" onclick="window.__tvlCalMove(1)" class="w-8 h-8 rounded-full bg-sky-50 text-[#0194f3] font-black text-base cursor-pointer">›</button>
              </div>
            </div>
            <div class="flex gap-1.5 mb-2.5">
              <select onchange="window.__tvlCalJumpMonth(this.value)" class="flex-1 text-[11px] font-bold border border-slate-200 rounded-lg px-2 py-1.5 bg-white">
                ${MONTHS_FULL.map((mn, i) => `<option value="${i}" ${i === m0 ? 'selected' : ''}>${mn}</option>`).join('')}
              </select>
              <select onchange="window.__tvlCalJumpYear(this.value)" class="w-24 text-[11px] font-bold border border-slate-200 rounded-lg px-2 py-1.5 bg-white">
                ${[2026,2027,2028,2029,2030,2031,2032].map(yr => `<option value="${yr}" ${yr === y ? 'selected' : ''}>${yr}</option>`).join('')}
              </select>
            </div>
            <div class="tvl-cal-grid text-[10.5px] font-extrabold text-slate-500 mb-1.5">
              ${DAYS_SHORT.map((dn, i) => `<div class="${i === 0 ? 'text-rose-500' : ''}">${dn}</div>`).join('')}
            </div>
            <div class="tvl-cal-grid">${cells.join('')}</div>
            <div class="mt-3 text-[9.5px] text-slate-500 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
              <span class="inline-block w-3 h-1 bg-emerald-500 rounded mr-1 align-middle"></span> Estimasi harga termurah (${T.roundTrip ? 'PP' : '1 arah'}) dalam ribuan Rupiah.
            </div>
          </div>
        ` : `
          <div class="tvl-scroll p-3">
            <div class="text-[10.5px] text-center text-slate-500 font-semibold mb-2">Showing ${T.roundTrip ? 'round-trip' : 'one-way'} estimates in IDR (ribuan)</div>
            <div class="overflow-x-auto">
              <table class="tvl-price-tbl">
                <thead>
                  <tr class="bg-slate-50 text-slate-600">
                    <th class="text-[9px]">Ret ↓ / Dep →</th>
                    ${depCols.map(dc => `<th class="text-[9.5px]">${fmtShortDate(dc)}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${retRows.map(rc => `<tr>
                    <th class="bg-slate-50 text-[9.5px] text-slate-600">${fmtShortDate(rc)}</th>
                    ${depCols.map(dc => {
                      if (rc < dc) return '<td class="bg-slate-50 text-slate-300">-</td>';
                      const pv = Math.round(baseCalFare * (dateMult(dc) + dateMult(rc)) / 2 / 1000);
                      const act = dc === T.depDate && rc === T.retDate;
                      const low = pv <= minTblP * 1.03;
                      return `<td class="${act ? 'is-active' : low ? 'is-low' : ''}" onclick="window.__tvlPickMatrix('${dc}','${rc}')">${pv.toLocaleString('id-ID')}</td>`;
                    }).join('')}
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `}
        <div class="p-3 border-t border-slate-200 bg-white shrink-0">
          <button type="button" onclick="window.__tvlCloseCal()" class="w-full py-2.5 rounded-full bg-[#0194f3] text-white text-[13px] font-black cursor-pointer shadow">
            Continue with ${fmtCompactRange(T.depDate, T.retDate, T.roundTrip)}
          </button>
        </div>
      </div>`;
    }

    let paxModalHtml = '';
    if (T.showPaxModal) {
      const paxRow = (label, sub, key, minV) => `<div class="flex items-center justify-between py-2.5 border-b border-slate-100">
        <div><div class="text-[12.5px] font-extrabold text-slate-900">${label}</div><div class="text-[10px] text-slate-500">${sub}</div></div>
        <div class="flex items-center gap-3">
          <button type="button" onclick="window.__tvlStepPax('${key}', -1, ${minV})" class="w-7 h-7 rounded-full border border-slate-300 text-slate-700 font-black cursor-pointer">−</button>
          <span class="w-4 text-center text-[13px] font-black">${T[key]}</span>
          <button type="button" onclick="window.__tvlStepPax('${key}', 1, ${minV})" class="w-7 h-7 rounded-full border border-[#0194f3] text-[#0194f3] font-black cursor-pointer">+</button>
        </div>
      </div>`;
      paxModalHtml = `<div class="tvl-sheet-backdrop" onclick="window.__tvlTogglePaxModal()">
        <div class="tvl-sheet" onclick="event.stopPropagation()">
          <div class="text-[14px] font-black text-slate-900 mb-2">Jumlah Penumpang</div>
          ${paxRow('Dewasa (Adult)', 'Usia 12+ tahun', 'adults', 1)}
          ${paxRow('Anak (Child)', 'Usia 2 - 11 tahun', 'children', 0)}
          ${paxRow('Bayi (Infant)', 'Di bawah 2 tahun', 'infants', 0)}
          <button type="button" onclick="window.__tvlTogglePaxModal()" class="w-full mt-3 py-2.5 rounded-full bg-[#0194f3] text-white text-[13px] font-black cursor-pointer">Simpan</button>
        </div>
      </div>`;
    }

    // STEP 5: Checkout & Payment Selection (replaces silent toast failure!)
    if (T.step === 5 && T.depFlight) {
      const calc = calcTotal();
      const fareObj = getSelectedFare();
      const isIntl = orig.country !== dest.country;
      const hasPassport = !!(typeof state !== 'undefined' && state && (state.hasPassport || (state.diaspora && state.diaspora.documents && state.diaspora.documents.paspor && state.diaspora.documents.paspor.owned)));
      const curCash = (typeof state !== 'undefined' && state) ? Number(state.cash ?? state.balance ?? 0) : 0;
      const curBank = (typeof state !== 'undefined' && state && typeof state.bank === 'number') ? state.bank : curCash;
      const activeBal = T.payMethod === 'cash' ? curCash : (T.payMethod === 'mybca' ? curBank : Infinity);
      const brandLabel = (typeof getBrandMode === 'function' && getBrandMode() === 'parody') ? 'myMCB' : 'myBCA';
      const lackBal = T.payMethod !== 'paylater' && activeBal < calc.total;

      const payOpt = (id, icon, title, sub, right) => `<div onclick="window.__tvlSetPay('${id}')" class="flex items-center justify-between gap-2 p-3 rounded-xl border cursor-pointer transition-all ${T.payMethod === id ? 'border-[#0194f3] bg-sky-50 ring-1 ring-[#0194f3]' : 'border-slate-200 bg-white hover:bg-slate-50'}">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-[20px] shrink-0">${icon}</span>
          <div class="min-w-0">
            <div class="text-[12.5px] font-extrabold text-slate-900 truncate">${title}</div>
            <div class="text-[10px] text-slate-500 truncate">${sub}</div>
          </div>
        </div>
        <div class="text-right shrink-0">${right}</div>
      </div>`;

      body = `<div class="tvl-header flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <button type="button" onclick="window.__tvlBack()" class="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center text-white text-lg font-bold cursor-pointer">←</button>
            <div class="min-w-0">
              <div class="text-[14px] font-extrabold truncate">Checkout &amp; Pembayaran</div>
              <div class="text-[10px] text-sky-100 truncate">Langkah Terakhir • Terbitkan E-Ticket</div>
            </div>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-black shrink-0">Bayar</span>
        </div>
        <div class="tvl-scroll p-3 space-y-2.5 pb-6" style="background:#f4f7fb;">
          ${isIntl && !hasPassport ? `<div class="rounded-xl bg-rose-50 border border-rose-300 p-3 flex items-start justify-between gap-2 text-[11px] text-rose-900">
            <div><div class="font-black">Paspor RI belum aktif!</div><div class="text-[10px] mt-0.5">Penerbangan internasional wajib memakai paspor valid.</div></div>
            <button type="button" onclick="window.closeTravelFlightApp(); if (typeof openApp === 'function') openApp('diaspora'); if (typeof migSetTab === 'function') migSetTab('docs');" class="shrink-0 px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-[9.5px] font-black cursor-pointer">Urus Paspor</button>
          </div>` : ''}

          <div class="tvl-card space-y-1.5" style="margin:0;">
            <div class="text-[12.5px] font-black text-slate-900">${orig.city} (${orig.code}) ${T.roundTrip ? '⇄' : '→'} ${dest.city} (${dest.code})</div>
            <div class="text-[10.5px] text-slate-600">Depart: <strong>${fmtFullDate(T.depDate)}</strong> • ${T.depFlight.depTime} - ${T.depFlight.arrTime} • ${T.depFlight.airline.name}</div>
            ${T.roundTrip && T.retFlight ? `<div class="text-[10.5px] text-slate-600">Return: <strong>${fmtFullDate(T.retDate)}</strong> • ${T.retFlight.depTime} - ${T.retFlight.arrTime} • ${T.retFlight.airline.name}</div>` : ''}
            <div class="text-[10.5px] text-slate-500 pt-1 border-t border-slate-100">${fareObj.name} • ${(T.adults || 1) + (T.children || 0) + (T.infants || 0)} Penumpang${T.withProtection ? ' • + Proteksi Perjalanan' : ''}</div>
          </div>

          <div class="tvl-card space-y-2" style="margin:0;">
            <div class="text-[12px] font-black text-slate-900">Pilih Metode Pembayaran</div>
            ${payOpt('mybca', '🏦', brandLabel + ' Virtual Account', 'Verifikasi instan • Tanpa biaya admin', `<div class="text-[10px] font-extrabold ${curBank < calc.total ? 'text-rose-600' : 'text-emerald-700'}">${rp(curBank)}</div><div class="text-[8.5px] text-slate-400">Saldo</div>`)}
            ${payOpt('cash', '💵', 'Kas / Tunai', 'Potong langsung dari saldo kas', `<div class="text-[10px] font-extrabold ${curCash < calc.total ? 'text-rose-600' : 'text-emerald-700'}">${rp(curCash)}</div><div class="text-[8.5px] text-slate-400">Saldo</div>`)}
            ${payOpt('paylater', '💳', 'TPayLater / Cicilan 0%', 'Bayar bulan depan • E-Ticket langsung terbit', `<span class="text-[9px] font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">Aktif</span>`)}
          </div>

          ${lackBal ? `<div class="rounded-xl bg-amber-50 border border-amber-300 px-3 py-2.5 text-[10.5px] text-amber-900">
            <strong>Saldo belum mencukupi:</strong> butuh <strong>${rp(calc.total)}</strong>, saldo tersedia <strong>${rp(activeBal)}</strong>. Pilih <strong>TPayLater</strong> di atas atau ganti kelas kabin ke <em>Economy</em>.
          </div>` : ''}

          <div class="tvl-card space-y-1.5" style="margin:0;">
            <div class="text-[11.5px] font-black text-slate-900">Rincian Harga</div>
            <div class="flex justify-between text-[11px] text-slate-600"><span>Tiket (${fareObj.name})</span><span>${rp(calc.subtotal)}</span></div>
            ${T.withProtection ? `<div class="flex justify-between text-[11px] text-slate-600"><span>Proteksi Perjalanan</span><span>${rp(calc.protFee)}</span></div>` : ''}
            ${T.promoApplied && calc.discount ? `<div class="flex justify-between text-[11px] text-emerald-700"><span>Diskon Promo 'TERBANGYUK'</span><span>-${rp(calc.discount)}</span></div>` : ''}
            <div class="flex justify-between text-[13px] font-black text-slate-900 pt-1.5 border-t border-slate-100"><span>Total Bayar</span><span class="text-[#0070c0]">${rp(calc.total)}</span></div>
          </div>
        </div>
        <div class="shrink-0 bg-white border-t border-slate-200 px-3.5 py-3 flex items-center justify-between gap-3">
          <div>
            <div class="text-[9.5px] font-bold text-slate-500">Total Tagihan</div>
            <div class="text-[15.5px] font-black text-[#0070c0] leading-tight">${rp(calc.total)}</div>
          </div>
          <button type="button" onclick="window.__tvlConfirmBuy()" class="px-6 py-2.5 rounded-full ${isIntl && !hasPassport ? 'bg-slate-400' : lackBal ? 'bg-amber-600' : 'bg-emerald-600 hover:bg-emerald-700'} text-white font-black text-[13px] shadow cursor-pointer active:scale-95 transition-transform">
            ${isIntl && !hasPassport ? 'Butuh Paspor' : lackBal ? 'Saldo Kurang' : 'Bayar Sekarang'}
          </button>
        </div>`;
    }

    ov.innerHTML = `<div class="tvl-shell">${body}${T.pickerMode ? renderPickerSheet() : ''}${calModalHtml}${paxModalHtml}</div>`;
    ov.classList.remove('hidden');
  }

  // Public API
  window.openTravelFlightApp = function(destCode) {
    if (destCode && AP_MAP[destCode]) T.dest = destCode;
    T.step = 0; T.roundTrip = true; T.directOnly = false; T.bagOnly = false; T.airlineFilter = ''; T.depFlight = null; T.retFlight = null; T.showPriceSheet = false; T.showCalModal = false; T.showPaxModal = false; T.pickerMode = null;
    const dt = parseIso(T.depDate);
    T.calYear = dt.getFullYear(); T.calMonth = dt.getMonth();
    render();
  };
  window.__tvlSetHomeTab = (tab) => { T.homeTab = tab; if (tab === 'multi' && typeof showToast === 'function') showToast('Multi-city aktif dalam mode rute utama.'); render(); };
  window.__tvlDoSearch = () => {
    T.recentSearch = { orig: T.orig, dest: T.dest, depDate: T.depDate, retDate: T.retDate, roundTrip: T.roundTrip };
    T.step = 1; T.depFlight = null; T.retFlight = null; render();
  };
  window.__tvlApplyRecent = () => {
    if (!T.recentSearch) return;
    T.orig = T.recentSearch.orig; T.dest = T.recentSearch.dest; T.depDate = T.recentSearch.depDate; T.retDate = T.recentSearch.retDate; T.roundTrip = T.recentSearch.roundTrip;
    window.__tvlDoSearch();
  };
  window.__tvlClearRecent = () => { T.recentSearch = null; render(); };
  window.__tvlClearReturn = () => { T.roundTrip = false; render(); };
  window.__tvlEnableReturn = () => { T.roundTrip = true; if (T.retDate <= T.depDate) T.retDate = addDays(T.depDate, 2); render(); };
  window.__tvlSetCabin = (val) => {
    T.cabinClass = val;
    if (val === 'Business') T.fareId = 'business';
    else if (val === 'First Class') T.fareId = 'first';
    else if (val === 'Premium Economy') T.fareId = 'prem_eco';
    else T.fareId = 'eco_flex';
    render();
  };
  window.__tvlTogglePaxModal = () => { T.showPaxModal = !T.showPaxModal; render(); };
  window.__tvlStepPax = (k, d, minV) => { T[k] = Math.max(minV, Math.min(9, (T[k] || 0) + d)); render(); };
  window.__tvlQuickPick = (code, dateIso) => {
    if (AP_MAP[code]) T.dest = code;
    T.depDate = dateIso; T.retDate = addDays(dateIso, 2); T.roundTrip = true;
    window.__tvlDoSearch();
  };
  window.__tvlOpenCal = (target) => {
    T.calTarget = target || 'dep';
    const dt = parseIso(T.calTarget === 'ret' ? T.retDate : T.depDate);
    T.calYear = dt.getFullYear(); T.calMonth = dt.getMonth();
    T.calTab = 'calendar';
    T.showCalModal = true; render();
  };
  window.__tvlCloseCal = () => { T.showCalModal = false; render(); };
  window.__tvlSetCalTab = (tab) => { T.calTab = tab; render(); };
  window.__tvlCalTarget = (tgt) => { T.calTarget = tgt; render(); };
  window.__tvlCalMove = (delta) => {
    let nm = T.calMonth + delta, ny = T.calYear;
    if (nm < 0) { nm = 11; ny = Math.max(2026, ny - 1); }
    if (nm > 11) { nm = 0; ny = Math.min(2032, ny + 1); }
    T.calMonth = nm; T.calYear = ny; render();
  };
  window.__tvlCalJumpMonth = (m) => { T.calMonth = Number(m); render(); };
  window.__tvlCalJumpYear = (y) => { T.calYear = Number(y); render(); };
  window.__tvlCalPick = (iso) => {
    if (T.calTarget === 'dep' || !T.roundTrip) {
      T.depDate = iso;
      if (T.retDate < T.depDate) T.retDate = addDays(iso, 2);
      if (T.roundTrip) T.calTarget = 'ret';
    } else {
      if (iso < T.depDate) { T.retDate = T.depDate; T.depDate = iso; }
      else T.retDate = iso;
    }
    render();
  };
  window.__tvlPickMatrix = (depIso, retIso) => {
    T.depDate = depIso; T.retDate = retIso; T.roundTrip = true; T.showCalModal = false; render();
  };
  window.__tvlSetDateIso = (iso) => {
    if (T.step === 1) { T.depDate = iso; if (T.retDate < T.depDate) T.retDate = addDays(iso, 2); }
    else { T.retDate = iso; }
    render();
  };
  window.closeTravelFlightApp = () => { const ov = document.getElementById('travelFlightOverlay'); if (ov) ov.classList.add('hidden'); };
  window.__tvlOpenPicker = (mode) => { T.pickerMode = mode; T.pickerQuery = ''; T.pickerCont = 'Semua'; render(); setTimeout(() => document.getElementById('tvlPickerInput')?.focus(), 60); };
  window.__tvlClosePicker = () => { T.pickerMode = null; render(); };
  window.__tvlPickerSearch = (val) => { T.pickerQuery = val; render(); const el = document.getElementById('tvlPickerInput'); if (el) { el.focus(); el.setSelectionRange(val.length, val.length); } };
  window.__tvlPickerCont = (c) => { T.pickerCont = c; render(); };
  window.__tvlPickAirport = (code) => { if (T.pickerMode === 'orig') T.orig = code; else T.dest = code; T.pickerMode = null; T.step = 1; T.depFlight = null; T.retFlight = null; render(); };
  window.__tvlSwapRoute = () => { const tmp = T.orig; T.orig = T.dest; T.dest = tmp; T.step = 1; T.depFlight = null; T.retFlight = null; render(); };
  window.__tvlToggleTrip = () => { T.roundTrip = !T.roundTrip; T.step = 1; T.retFlight = null; render(); };
  window.__tvlSetDate = (i) => { if (T.step === 1) T.depDateIdx = i; else T.retDateIdx = i; render(); };
  window.__tvlCycleSort = () => { T.sort = T.sort === 'cheapest' ? 'fastest' : T.sort === 'fastest' ? 'earliest' : 'cheapest'; render(); };
  window.__tvlToggleDirect = () => { T.directOnly = !T.directOnly; render(); };
  window.__tvlToggleBag = () => { T.bagOnly = !T.bagOnly; render(); };
  window.__tvlSetAirline = (code) => { T.airlineFilter = code; render(); };
  window.__tvlTogglePromo = () => { T.promoApplied = !T.promoApplied; render(); };
  window.__tvlPickDep = (uid) => { T.depFlight = buildFlights(T.orig, T.dest, T.depDate).find(f => f.uid === uid) || null; T.step = T.roundTrip ? 2 : 3; render(); };
  window.__tvlSwitchDep = (uid) => { T.depFlight = buildFlights(T.orig, T.dest, T.depDate).find(f => f.uid === uid) || null; render(); };
  window.__tvlPickRet = (uid) => { T.retFlight = buildFlights(T.dest, T.orig, T.retDate).find(f => f.uid === uid) || null; T.step = 3; render(); };
  window.__tvlPickFare = (id) => { T.fareId = id; render(); };
  window.__tvlToggleProt = () => { T.withProtection = !T.withProtection; render(); };
  window.__tvlGoCheckout = () => { T.step = 4; render(); };
  window.__tvlTogglePriceSheet = () => { T.showPriceSheet = !T.showPriceSheet; render(); };
  window.__tvlBack = () => { T.step = Math.max(0, T.step - 1); if (T.step === 2 && !T.roundTrip) T.step = 1; T.showPriceSheet = false; render(); };

  // Deterministic 6-letter PNR generator (e.g. CJAPXK)
  function makePnr(seedStr) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    let h = hashSeed(seedStr + ':' + Date.now());
    let out = '';
    for (let i = 0; i < 6; i++) {
      out += chars[h % chars.length];
      h = Math.floor(h / 7) + hashSeed(out + i);
    }
    return out;
  }

  // Deterministic lightweight inline SVG QR code for the PNR
  function makeQrSvg(code, size = 56) {
    let h = hashSeed('QR:' + code);
    const cells = 11;
    const rects = [];
    const finder = (ox, oy) => {
      rects.push(`<rect x="${ox}" y="${oy}" width="3" height="3" fill="#0284c7"/>`);
      rects.push(`<rect x="${ox+0.5}" y="${oy+0.5}" width="2" height="2" fill="#fff"/>`);
      rects.push(`<rect x="${ox+1}" y="${oy+1}" width="1" height="1" fill="#0284c7"/>`);
    };
    finder(0, 0); finder(cells - 3, 0); finder(0, cells - 3);
    for (let y = 0; y < cells; y++) {
      for (let x = 0; x < cells; x++) {
        if ((x < 4 && y < 4) || (x >= cells - 4 && y < 4) || (x < 4 && y >= cells - 4)) continue;
        h = Math.imul(h ^ (x * 31 + y * 17), 16777619) >>> 0;
        if (h % 2 === 0) rects.push(`<rect x="${x}" y="${y}" width="0.95" height="0.95" fill="#0284c7"/>`);
      }
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${cells} ${cells}" style="background:#fff;padding:3px;border-radius:4px;border:1px solid #cbd5e1;flex-shrink:0;">${rects.join('')}</svg>`;
  }

  function renderEticketLeg(legTitleEn, legTitleId, dateLbl, f, pnr, subclassLabel) {
    return `
      <div style="padding:10px 14px 4px;">
        <div style="font-size:10.5px;color:#475569;font-weight:700;margin-bottom:6px;">${legTitleEn} / <span style="font-style:italic;font-weight:600;">${legTitleId}</span></div>
        <div style="display:grid;grid-template-columns:82px 1fr 94px;gap:8px;align-items:start;">
          <div>
            <div style="display:inline-flex;align-items:center;gap:4px;">${renderAirlineBadge(f.airline)}<span style="font-size:10px;font-weight:900;color:${f.airline.color};line-height:1.1;">${f.airline.name}</span></div>
            <div style="font-size:10px;font-weight:800;color:#0f172a;margin-top:3px;">${f.flightNo}</div>
            <div style="font-size:8.5px;color:#64748b;margin-top:2px;">${subclassLabel}</div>
            <div style="font-size:8px;color:#64748b;margin-top:2px;">${f.aircraft}</div>
          </div>
          <div>
            <div style="font-size:10px;font-weight:700;color:#334155;margin-bottom:6px;">${dateLbl}</div>
            <div style="display:grid;grid-template-columns:36px 14px 1fr;gap:4px;align-items:stretch;">
              <div style="font-size:11.5px;font-weight:800;color:#0f172a;">${f.depTime}</div>
              <div style="display:flex;flex-direction:column;align-items:center;padding:3px 0;">
                <span style="width:7px;height:7px;border-radius:99px;background:#64748b;display:block;"></span>
                <span style="flex:1;width:1.5px;background:#94a3b8;min-height:18px;display:block;"></span>
              </div>
              <div>
                <div style="font-size:10.5px;font-weight:800;color:#0f172a;line-height:1.15;">${f.orig.city} (${f.orig.code})</div>
                <div style="font-size:8.5px;color:#64748b;line-height:1.2;">${f.orig.name} - ${f.origTerm}</div>
              </div>
              <div style="font-size:11.5px;font-weight:800;color:#0f172a;">${f.arrTime}${f.dayPlus ? `<sup style="font-size:7px;color:#e11d48;">+${f.dayPlus}d</sup>` : ''}</div>
              <div style="display:flex;flex-direction:column;align-items:center;padding:1px 0;">
                <span style="width:7px;height:7px;border-radius:99px;background:#475569;display:block;"></span>
              </div>
              <div>
                <div style="font-size:10.5px;font-weight:800;color:#0f172a;line-height:1.15;">${f.dest.city} (${f.dest.code})</div>
                <div style="font-size:8.5px;color:#64748b;line-height:1.2;">${f.dest.name} - ${f.destTerm}</div>
              </div>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:8px;color:#475569;font-weight:700;line-height:1.2;">Booking Code (PNR)<br/><span style="font-style:italic;font-weight:600;color:#64748b;">Kode Booking (PNR)</span></div>
            <div class="etk-pnr" style="margin-top:3px;">${pnr}</div>
          </div>
        </div>
      </div>
    `;
  }

  window.openTravelEticket = function(tkt) {
    if (!tkt) return;
    let ov = document.getElementById('tvlEticketOverlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'tvlEticketOverlay';
      document.body.appendChild(ov);
    }
    const subMap = {
      eco_promo: 'Subclass U (Promo)',
      eco_value: 'Subclass Q (Value)',
      eco_flex: 'Subclass Y (Flex)',
      prem_eco: 'Subclass W (Premium)',
      business: 'Subclass C (Business)',
      first: 'Subclass F (First Class)',
    };
    const subLbl = subMap[tkt.fareId] || 'Subclass Y';
    const prefix = (typeof state !== 'undefined' && state && String(state.gender || '').toLowerCase().startsWith('p')) ? 'Ny.' : 'Tn.';
    ov.innerHTML = `
      <div class="etk-sheet">
        <div class="etk-top">
          <div>
            <div style="font-size:19px;font-weight:800;color:#1e293b;line-height:1.1;">E-ticket / <span style="font-style:italic;color:#64748b;font-weight:600;">E-tiket</span></div>
            <div style="font-size:11px;color:#475569;margin-top:2px;">Departure Flight / <span style="font-style:italic;color:#64748b;">Penerbangan Pergi</span></div>
          </div>
          <div class="etk-ribbon">
            <span>traveloka</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M21 5c-4 1-7 3-9 6-2-2-5-3-9-3 3 2 5 4 6 7-1 1-2 2-4 3 3 0 6-1 8-3 2 2 5 3 8 3-2-1-3-2-4-3 1-3 3-6 4-10z"/></svg>
          </div>
        </div>

        ${renderEticketLeg('Outbound', 'Berangkat', tkt.depDateLbl, tkt.depFlight, tkt.pnr, subLbl)}
        ${tkt.retFlight ? `<div style="border-top:1px dashed #cbd5e1;margin:8px 14px 0;"></div>${renderEticketLeg('Return', 'Pulang', tkt.retDateLbl, tkt.retFlight, tkt.pnr, subLbl)}` : ''}

        <div class="etk-strip">
          <div class="etk-strip-item">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1e293b" stroke-width="1.8" style="flex-shrink:0;"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 16c0-1.5 1.3-2.5 3-2.5s3 1 3 2.5M14 10h5M14 13.5h5"/></svg>
            <span>Tunjukkan e-tiket dan identitas para penumpang saat check-in</span>
          </div>
          <div class="etk-strip-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1e293b" stroke-width="1.8" style="flex-shrink:0;"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
            <span>Check-in paling lambat <strong>90 menit</strong> sebelum keberangkatan</span>
          </div>
          <div class="etk-strip-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1e293b" stroke-width="1.8" style="flex-shrink:0;"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>
            <span>Waktu tertera adalah waktu bandara setempat</span>
          </div>
        </div>

        <div style="padding:2px 14px 18px;">
          <table class="etk-table">
            <thead>
              <tr>
                <th style="width:28px;">No.<br/><span style="font-style:italic;font-weight:500;color:#64748b;">No.</span></th>
                <th>Passenger(s)<br/><span style="font-style:italic;font-weight:500;color:#64748b;">Nama Penumpang</span></th>
                <th style="width:76px;">Ticket Type<br/><span style="font-style:italic;font-weight:500;color:#64748b;">Jenis Tiket</span></th>
                <th style="width:82px;">Baggage<br/><span style="font-style:italic;font-weight:500;color:#64748b;">Bagasi ${tkt.depFlight.orig.code} - ${tkt.depFlight.dest.code}</span></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td><strong>${prefix} ${tkt.passengerName}</strong></td>
                <td>Dewasa</td>
                <td>${tkt.bagKg} kg</td>
              </tr>
            </tbody>
          </table>
          ${tkt.withProtection ? '<div style="margin-top:8px;padding:6px 10px;border-radius:7px;background:#ecfdf5;border:1px solid #a7f3d0;font-size:9.5px;color:#065f46;font-weight:700;">✓ Dilindungi Travel Protection (refund 50% &amp; asuransi delay/bagasi)</div>' : ''}
        </div>

        <div style="border-top:1.5px solid #1e293b;margin:0 14px;padding:10px 0;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:10px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="width:30px;height:30px;border-radius:99px;border:1.5px solid #1e293b;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:8px;font-weight:900;line-height:1;">24<span style="font-weight:600;font-size:6.5px;">jam</span></span>
            <div>
              <div style="color:#475569;">Customer Service (Indonesia)</div>
              <div style="font-size:12px;font-weight:800;color:#0f172a;">0804-1500-308</div>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="color:#475569;">Customer Service Email</div>
            <div style="font-size:11.5px;font-weight:800;color:#0f172a;">cs@traveloka.com</div>
          </div>
        </div>

        <div class="etk-bottom-banner">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <svg width="36" height="44" viewBox="0 0 36 44" fill="none" stroke="#0369a1" stroke-width="1.6" style="flex-shrink:0;"><rect x="6" y="3" width="24" height="38" rx="4" fill="#bae6fd"/><path d="M13 18l5-5 5 5M18 13v12" stroke-linecap="round"/><circle cx="18" cy="36" r="1.4" fill="#0369a1"/></svg>
            <div style="font-size:9px;color:#334155;line-height:1.3;">
              <div style="font-size:12px;font-weight:900;color:#0f172a;">Tidak perlu print!</div>
              Tunjukkan e-tiket di Traveloka App saat check-in. Simpan kode booking <strong>${tkt.pnr}</strong>.
            </div>
          </div>
          ${makeQrSvg(tkt.pnr, 56)}
        </div>

        <div class="etk-actions" style="display:flex;gap:8px;padding:10px 14px;background:#f8fafc;border-top:1px solid #e2e8f0;">
          <button type="button" onclick="window.print()" style="flex:1;padding:9px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-size:11.5px;font-weight:800;cursor:pointer;">🖨 Print / Simpan PDF</button>
          <button type="button" onclick="window.closeTravelEticket()" style="flex:1;padding:9px;border-radius:10px;border:none;background:#0194f3;color:#fff;font-size:11.5px;font-weight:800;cursor:pointer;">Selesai</button>
        </div>
      </div>
    `;
    ov.classList.remove('hidden');
  };

  window.closeTravelEticket = () => {
    const ov = document.getElementById('tvlEticketOverlay');
    if (ov) ov.classList.add('hidden');
  };

  window.openTravelEticketByPnr = (pnr) => {
    const list = (typeof state !== 'undefined' && state && Array.isArray(state.etickets)) ? state.etickets : [];
    const found = list.find(x => x && x.pnr === pnr) || (typeof pnr === 'number' ? list[pnr] : null);
    if (!found) {
      if (typeof showToast === 'function') showToast('E-ticket tidak ditemukan di arsip.');
      return false;
    }
    window.openTravelEticket(found);
    return true;
  };

  window.__tvlOpenCheckout = () => {
    if (!T.depFlight) { if (typeof showToast === 'function') showToast('Pilih jadwal penerbangan terlebih dahulu.'); return; }
    T.step = 5;
    T.showPriceSheet = false;
    render();
  };
  window.__tvlSetPay = (m) => { T.payMethod = m; render(); };

  window.__tvlConfirmBuy = () => {
    if (!T.depFlight) return;
    const orig = AP_MAP[T.orig], dest = AP_MAP[T.dest];
    const isIntl = orig.country !== dest.country;
    const hasPassport = (typeof state !== 'undefined' && state && (state.hasPassport || (state.diaspora && state.diaspora.documents && state.diaspora.documents.paspor && state.diaspora.documents.paspor.owned)));
    if (isIntl && !hasPassport) {
      if (typeof showToast === 'function') showToast('Wajib punya Paspor RI aktif untuk penerbangan internasional!');
      return;
    }
    const calc = calcTotal();
    const curCash = (typeof state !== 'undefined' && state) ? Number(state.cash ?? state.balance ?? 0) : 0;
    const curBank = (typeof state !== 'undefined' && state && typeof state.bank === 'number') ? state.bank : curCash;
    const useMethod = T.payMethod || 'mybca';
    if (useMethod === 'cash' && curCash < calc.total) {
      if (typeof showToast === 'function') showToast(`Saldo Kas kurang! Butuh ${rp(calc.total)}. Coba TPayLater.`);
      return;
    }
    if (useMethod === 'mybca' && curBank < calc.total) {
      if (typeof showToast === 'function') showToast(`Saldo bank kurang! Butuh ${rp(calc.total)}. Coba TPayLater.`);
      return;
    }
    const route = `${orig.city} (${orig.code}) ${T.roundTrip ? '⇄' : '→'} ${dest.city} (${dest.code})`;
    const issuedPnr = makePnr(route + T.depFlight.flightNo);
    if (typeof state !== 'undefined' && state) {
      if (useMethod === 'paylater') {
        if (!state.spaylater) state.spaylater = { limit: 3000000, used: 0 };
        state.spaylater.used = (state.spaylater.used || 0) + calc.total;
      } else if (useMethod === 'mybca' && typeof state.bank === 'number') {
        state.bank -= calc.total;
      } else if (typeof state.cash === 'number') {
        state.cash -= calc.total;
      } else if (typeof state.balance === 'number') {
        state.balance -= calc.total;
      }
      if (typeof addMutasi === 'function') addMutasi(`Tiket ${T.depFlight.airline.name} ${route}`, calc.total, 'debit');
      if (state.diaspora && Array.isArray(state.diaspora.travelHistory)) {
        state.diaspora.travelHistory.unshift({
          age: state.age,
          type: isIntl ? 'Perjalanan LN' : 'Penerbangan Domestik',
          route,
          pnr: issuedPnr,
          note: `${T.depFlight.airline.name} ${T.depFlight.flightNo} • ${T.depFlight.aircraft} • ${getSelectedFare().name}`
        });
      }
      if (typeof addLog === 'function') addLog('Perjalanan', `E-ticket terbit: ${route} (${T.depFlight.airline.name} ${T.depFlight.flightNo}, ${T.depFlight.aircraft}).`);
      if (typeof saveState === 'function') saveState();
      if (typeof updateUI === 'function') try { updateUI(); } catch (_) {}
    }
    if (typeof pushWaSystemMsg === 'function') {
      pushWaSystemMsg('sistem', `E-Ticket ${T.depFlight.airline.name} ${T.depFlight.flightNo} terbit! Rute ${route} (${getSelectedFare().name}) • ${T.depFlight.aircraft}. Total ${rp(calc.total)}.`);
    }
    const fareObj = getSelectedFare();
    const bagFinal = Math.max(T.depFlight.bag, fareObj.id === 'business' ? 35 : fareObj.id === 'first' ? 45 : fareObj.id === 'prem_eco' ? 30 : T.depFlight.bag);
    const tktObj = {
      pnr: issuedPnr,
      passengerName: (typeof state !== 'undefined' && state && state.name) ? state.name : 'Warga Negara Indonesia',
      depFlight: T.depFlight,
      retFlight: T.roundTrip ? T.retFlight : null,
      depDateLbl: fmtFullDate(T.depDate),
      retDateLbl: fmtFullDate(T.retDate),
      fareId: fareObj.id,
      bagKg: bagFinal,
      withProtection: T.withProtection,
      total: calc.total,
    };
    if (typeof state !== 'undefined' && state) {
      if (!Array.isArray(state.etickets)) state.etickets = [];
      state.etickets.unshift(tktObj);
      if (state.etickets.length > 20) state.etickets.length = 20;
      if (typeof saveState === 'function') saveState();
    }
    if (typeof showToast === 'function') showToast(`E-Ticket ${tktObj.pnr} terbit!`);
    window.closeTravelFlightApp();
    window.openTravelEticket(tktObj);
  };

  // Override migBookFlight to launch our full Traveloka-style Flight Booking App
  const _CITY_TO_IATA = {
    singapore: 'SIN', singapura: 'SIN', tokyo: 'HND', osaka: 'KIX', seoul: 'ICN',
    'kuala lumpur': 'KUL', bangkok: 'BKK', london: 'LHR', paris: 'CDG',
    amsterdam: 'AMS', berlin: 'BER', dubai: 'DXB', doha: 'DOH', jeddah: 'JED',
    sydney: 'SYD', melbourne: 'MEL', 'new york': 'JFK', 'los angeles': 'LAX',
    istanbul: 'IST', 'hong kong': 'HKG', taipei: 'TPE', manila: 'MNL',
  };
  const origMigBook = window.migBookFlight;
  window.migBookFlight = function(destId, isReturnHome) {
    if (isReturnHome) {
      if (typeof origMigBook === 'function') return origMigBook(destId, true);
    }
    let code = 'SIN';
    try {
      const c = (typeof window.getMigCountry === 'function') ? window.getMigCountry(destId) : null;
      if (c && c.city) {
        const key = String(c.city).toLowerCase();
        code = _CITY_TO_IATA[key] || (AIRPORTS.find(a => a.city.toLowerCase() === key)?.code) || 'SIN';
      }
    } catch (_) {}
    window.openTravelFlightApp(code);
  };
})();
