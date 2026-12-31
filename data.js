// Family data. Do not edit by hand without checking tests/data.test.js.
// Moved verbatim from the original index.html.
const PEOPLE = {
  // === GEN 0 - Max ===
  max: { name: 'Max Greenwald', initials: 'MG', rel: 'YOU', branch: 'center', gender: 'M' },
  oliver: { name: 'Oliver Cahners Greenwald', initials: 'OCG', rel: 'BROTHER', branch: 'center', gender: 'M', notes: 'Middle name Cahners, in memory of Norman Lee Cahners. Hebrew name Shalom Nachman.' },
  grace: { name: 'Grace Greenwald', initials: 'GG', rel: 'SISTER', branch: 'center', gender: 'F' },

  // === GEN 1 - Parents ===
  bradley: { name: 'Bradley Greenwald', initials: 'BG', rel: 'FATHER', branch: 'gerald', gender: 'M' },
  mother: { name: 'Rachel Hoffman', initials: 'RH', rel: 'MOTHER', branch: 'hoffman', gender: 'F' },

  // Bradley's siblings
  stacey_gw: { name: 'Stacey Greenwald', initials: 'SG', rel: 'AUNT', branch: 'gerald', gender: 'F' },
  dan_gallagher: { name: 'Dan Gallagher', initials: 'DG', rel: 'UNCLE BY MARRIAGE', branch: 'gerald', gender: 'M', notes: 'Father of Ruthie and Henry. No dates were given.' },
  joshua_gw: { name: 'Joshua Greenwald', initials: 'JG', rel: 'UNCLE', branch: 'gerald', gender: 'M' },
  scott_gw: { name: 'Scott Greenwald', initials: 'SG', rel: 'UNCLE', branch: 'gerald', gender: 'M' },
  julie_gw: { name: 'Julie Ann (DeBlasi) Greenwald', initials: 'JG', rel: 'RELATIVE', branch: 'gerald', gender: 'F', notes: 'Wife of Scott Greenwald and mother of Brandon, Carlyn, and Isabella. Maiden name DeBlasi. Baruch Greenwald\'s 2021 family list names her Julie Ann De Blasi.', sources: ['Baruch Greenwald family list, 2021'] },
  holly_gw: { name: 'Holly (Ash) Greenwald', initials: 'HG', rel: 'AUNT BY MARRIAGE', branch: 'gerald', gender: 'F', notes: 'Max calls her Aunt Holly. Maiden name Ash. The 2008 Greenwald/Steinberg family roots-trip list names her Holly Greenwald. No dates were given.', sources: ['2008 Greenwald/Steinberg family roots-trip list'] },

  // Mother's siblings
  hugh_h: { name: 'Hugh Hoffman', initials: 'HH', rel: 'AUNT/UNCLE', branch: 'hoffman', gender: 'M' },
  eric_h: { name: 'Eric Hoffman', initials: 'EH', rel: 'HALF AUNT/UNCLE', branch: 'hoffman', gender: 'M' },

  // === GEN 0 - Cousins ===
  ruthie_gg: { name: 'Ruthie Mae Greenwald-Gallagher', initials: 'RG', rel: '1ST COUSIN', branch: 'gerald', gender: 'F' },
  henry_gg: { name: 'Henry Greenwald-Gallagher', initials: 'HG', rel: '1ST COUSIN', branch: 'gerald', gender: 'M' },
  amelia_gw: { name: 'Amelia Greenwald', initials: 'AG', rel: '1ST COUSIN', branch: 'gerald', gender: 'F' },
  lila_gw: { name: 'Lila Greenwald', initials: 'LG', rel: '1ST COUSIN', branch: 'gerald', gender: 'F' },
  brandon_gw: { name: 'Brandon Greenwald', initials: 'BG', rel: '1ST COUSIN', branch: 'gerald', gender: 'M' },
  carlyn_gw: { name: 'Carlyn Greenwald', initials: 'CG', rel: '1ST COUSIN', branch: 'gerald', gender: 'F' },
  isabella_gw: { name: 'Isabella Greenwald', initials: 'IG', rel: '1ST COUSIN', branch: 'gerald', gender: 'F' },
  emma_h: { name: 'Emma Hoffman', initials: 'EH', rel: '1ST COUSIN', branch: 'hoffman', gender: 'F', notes: 'Daughter of Hugh Hoffman. Marketing Creative Lead at NetJets Europe in London, February 2026 to present. Earlier roles at NetJets, American Airlines, Textron Aviation, and Bell Flight. Miami University, BA in Emerging Technology in Business and Design, Arts Management co-major, Communication Design minor, 2016 to 2020. Orono Senior High School, Minnesota, 2012 to 2016. LinkedIn mutual connections include Brad Greenwald and Rachel Greenwald.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Emma Hoffman', url: 'https://www.linkedin.com/in/emma-hoffman21/' }] },
  greta_h: { name: 'Greta Hoffman', initials: 'GH', rel: '1ST COUSIN', branch: 'hoffman', gender: 'F' },
  isabella_h: { name: 'Isabella Hoffman', initials: 'IH', rel: '1ST COUSIN', branch: 'hoffman', gender: 'F' },
  elana_h: { name: 'Elana Hoffman', initials: 'EH', rel: 'HALF 1ST COUSIN', branch: 'hoffman', gender: 'F' },

  // === GEN 2 - Grandparents ===
  gerald: { name: 'Gerald Greenwald', initials: 'GG', rel: 'GRANDFATHER', branch: 'gerald', gender: 'M', born: 'Sep 11, 1935, St. Louis, Missouri', notes: 'Princeton Club scholarship winner from University City High School in May 1953. Graduated cum laude from Princeton University in 1957 and entered Ford Motor Co. graduate training in Detroit in January 1958. The January 5, 1958 engagement notice says the wedding is tentatively planned for August. Married Glenda Lee Gerstein on June 29, 1958, at the Chase Hotel, with Rabbi Ephraim Epstein officiating. After a wedding trip to Mackinac Island they lived in Detroit. The July 13, 1958 Post-Dispatch printed her bridal portrait as Mrs. Gerald Greenwald, the former Miss Glenda Lee Gerstein.', sources: ['MyHeritage family site', 'Prabook', 'St. Louis Post-Dispatch'], links: [{ label: 'Profile (NNDB)', url: 'https://www.nndb.com/people/846/000127465/' }, { label: 'Profile (Prabook)', url: 'https://prabook.com/web/gerald.greenwald/1316209' }, { label: 'Bio (Greenbriar Equity Group)', url: 'https://www.greenbriar.com/team-member/gerald-greenwald-chair/' }, { label: 'Engagement notice, St. Louis Post-Dispatch, Jan 5, 1958', url: 'https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-01-05_80_4/page/n74' }, { label: 'Engagement notice and portrait, St. Louis Post-Dispatch, Jan 5, 1958 (Newspapers.com)', url: 'https://www.newspapers.com/image/140165582/' }, { label: 'Wedding report, St. Louis Post-Dispatch, Jul 13, 1958', url: 'https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-07-13_80_191/page/n87' }, { label: 'Bridal portrait, St. Louis Post-Dispatch, Jul 13, 1958', url: 'https://www.newspapers.com/image/141996460/' }] },
  gerrie: { name: 'Glenda (Gigi) Gerstein', initials: 'GG', rel: 'GRANDMOTHER', branch: 'gerald', gender: 'F', born: 'Feb 18, 1938', notes: 'MyHeritage gives her maiden name as Gerstein. Gigi is the name used on the earlier tree (Gigi Greenwald). Prabook and NNDB add a middle name, Lee, and her marriage to Gerald on June 29, 1958. Her parents are Sidney Gerstein and Sarah Eisenberg. The January 5, 1958 engagement notice gives her full name as Glenda Lee Gerstein, a University City High School graduate and a sophomore at Smith College. The engagement was announced at a cocktail party at 7427 Chamberlain Ave, University City, on December 28, 1957. The notice names her grandparents Mrs. Joseph Eisenberg, Mr. Eisenberg, Mrs. Sol Hoffman, and the late Sam Gerstein. Her sister Sally Ann Gerstein was maid of honor at the June 1958 wedding. Born February 18, 1938. The 1940 census lists her as Glendo, age 2, in Sidney and Sarah Gerstein\'s household at 5791 Kingsbury Ave, St. Louis, which fits that birth date. The 1950 census lists the family in University City at 7421 Chamberlain Ave, indexed as Cham Herlain. The July 13, 1958 Post-Dispatch printed her bridal portrait as Mrs. Gerald Greenwald, the former Miss Glenda Lee Gerstein.', sources: ['MyHeritage family site', 'Prabook', 'St. Louis Post-Dispatch', '1940 United States Federal Census', '1950 United States Federal Census', 'Ivy Steinberg family chart, 2021'], links: [{ label: 'Engagement notice and portrait, St. Louis Post-Dispatch, Jan 5, 1958', url: 'https://www.newspapers.com/image/140165582/' }, { label: 'Bridal portrait, St. Louis Post-Dispatch, Jul 13, 1958', url: 'https://www.newspapers.com/image/141996460/' }, { label: '1940 census, 5791 Kingsbury Ave, St. Louis', url: 'https://www.ancestry.com/search/collections/2442/records/87257943' }, { label: '1950 census, University City, Chamberlain Ave', url: 'https://www.ancestry.com/search/collections/62308/records/139830983' }] },
  // Eleanor is listed before Murray so a person with two partners sits between them on the row.
  eleanor: { name: 'Eleanor Reeves', initials: 'ER', rel: 'GRANDMOTHER', branch: 'reeves', gender: 'F', born: '1932, USA', notes: 'Honey, daughter of Charles and Minna Reeves. On December 26, 2026 she shared three family stories. Charles used Reeves because it was already his middle name, and Manes, a name shared with the Manes relatives, became the new middle name. Around 1938, as the family began building Oceanside Village in Old Orchard Beach, Maine, they put Reeves out front as the surname, a business choice in a place where antisemitism made a Jewish-sounding name costly. She still has a town hall property paper that carries the older Kapstein name. She also says her mother Minna was born at sea, on a ship sailing from America back to Europe that landed in Liverpool, England. And she remembers her parents marrying in 1921. The Portland Press Herald of June 4, 1938, names Eleanor among the Reeves children and says Minna left Portia Law School for Eleanor\'s birth in February 1933. The tree keeps the family birth year 1932.', sources: ['MyHeritage family site', 'Eleanor (Honey) Hoffman, oral history, Dec 26, 2026', 'Portland Press Herald'], links: [{ label: 'Wedding notice: "Eleanor Reeves Wed To Dr. M. S. Hoffman", IJN, Dec 28, 1962', url: 'https://www.coloradohistoricnewspapers.org/?a=d&d=IJN19621228-01.2.75' }, { label: 'Obituary (Feldman Mortuary)', url: 'https://feldmanmortuary.com/tribute/details/3471/Murray-Hoffman/obituary.html' }, { label: 'Obituary of daughter Dorris (Reeves) Berger, 2016 (Brezniak)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/dorris-reeves-berger/' }] },
  murray: { name: 'Murray Stanley Hoffman', initials: 'MH', rel: 'GRANDFATHER', branch: 'hoffman', gender: 'M', born: 'Apr 15, 1924, Denver, Colorado', died: 'Mar 23, 2018, Denver', notes: 'Born April 15, 1924, in Denver, Colorado. The date is on the 1930 census (age 5), the 1940 census (age 16), Harry Hoffman\'s 1928 naturalization petition, Murray\'s June 30, 1942 WWII draft card, and the 2018 obituaries. The draft card lists him as 6 feet 1 inch and 178 pounds. Died March 23, 2018, in Denver. Service March 26, 2018, at Temple Emanuel, with interment at Emanuel Cemetery. Middle name Stanley is on the gravestone. Attended East High School, earned a B.S. from the University of Denver in 1943, and an M.D. from the University of Colorado School of Medicine in 1947, first in his class. Residency at the University of Cincinnati, then a fellowship in cardiology and internal medicine at the Mayo Clinic. Served with the U.S. Public Health Service during the Korean War. Chief of cardiology at National Jewish Hospital. Closed his practice in 1992 and joined the University of Colorado School of Medicine as a professor of medicine and cardiology. He served in the Navy V-12 program in 1944-1945, and with the U.S. Public Health Service during the Korean War.', photo: 'photos/murray.jpg', photoSource: 'https://commons.wikimedia.org/wiki/File:Murray_S_Hoffman,_MD.jpg', photoCredit: 'Photo by Eric Hoffman, CC BY-SA 4.0, via Wikimedia Commons', sources: ['1930 United States Federal Census', '1940 United States Federal Census', 'U.S. WWII draft registration', 'MyHeritage family site', 'BillionGraves', 'Feldman Mortuary', 'Intermountain Jewish News'], links: [{ label: 'WWII draft card, June 30, 1942', url: 'https://www.ancestry.com/search/collections/2238/records/5096175' }, { label: 'Obituary (Feldman Mortuary)', url: 'https://feldmanmortuary.com/tribute/details/3471/Murray-Hoffman/obituary.html' }, { label: 'Obituary (Intermountain Jewish News)', url: 'https://www.ijn.com/dr-murray-hoffman/' }, { label: 'Wedding notice: "Eleanor Reeves Wed To Dr. M. S. Hoffman", IJN, Dec 28, 1962', url: 'https://www.coloradohistoricnewspapers.org/?a=d&d=IJN19621228-01.2.75' }] },

  // Gerald's siblings (children of Frank & Leah)
  baruch_gw2: { name: 'Baruch Greenwald', initials: 'BG', rel: 'HALF GREAT UNCLE', branch: 'greenwald', gender: 'M', notes: 'Frank Greenwald\'s December 1990 obituary names him Baruch (Ora) Greenwald.', sources: ['St. Louis Post-Dispatch', 'St. Louis Jewish Light'] },
  suzanne_gw: { name: 'Suzanne Greenwald', initials: 'SG', rel: 'GREAT AUNT', branch: 'greenwald', gender: 'F', notes: 'The 1949 notice and 1958 engagement spell her Suzann. The July 1958 wedding report prints Susan. A March 9, 1939, birth notice for Frank and Leah Greenwald of University City does not name the child and is only a probable match. Frank Greenwald\'s December 1990 obituary names her Susan Farkas.', sources: ['St. Louis Post-Dispatch', 'St. Louis Jewish Light'] },

  // Glenda's siblings (children of Sidney & Sarah)
  sally_gerstein: { name: 'Sally Ann (Gerstein) Helfer', initials: 'SH', rel: 'GREAT AUNT', branch: 'gerstein', gender: 'F', born: 'Nov 29, 1936', died: 'Jul 31, 2019, Los Angeles, California', notes: 'Gigi\'s sister. The earlier tree spelled her surname Gidden. The July 1958 wedding report names her Sally Ann Gerstein, maid of honor for her sister. Sidney Gerstein\'s April 1973 notice names her Sally Ann (Mrs. Marc) Helfer. Born November 29, 1936. Died July 31, 2019. Service August 4, 2019, at Hillside Memorial Park, Los Angeles. The Los Angeles Times notice names her husband Marc, sister Glenda, and brother-in-law Jerry. She had no biological children. The notice names stepsons Mitchell and Jeffrey Helfer, step-grandchildren Alexis, Brett, and Marc, and step-great-granddaughter Sofie. Those stepchildren are not separate people in the tree. The 1940 census lists her as Sally A, age 3, at 5791 Kingsbury Ave. The 1950 census lists the household in University City at 7421 Chamberlain Ave.', sources: ['St. Louis Post-Dispatch', 'Los Angeles Times', '1940 United States Federal Census', '1950 United States Federal Census'], links: [{ label: 'Obituary: Sally A. Helfer, Los Angeles Times, Aug 2, 2019', url: 'https://www.legacy.com/us/obituaries/latimes/name/sally-helfer-obituary?id=8652192' }, { label: '1940 census, 5791 Kingsbury Ave, St. Louis', url: 'https://www.ancestry.com/search/collections/2442/records/87257943' }, { label: '1950 census, University City, Chamberlain Ave', url: 'https://www.ancestry.com/search/collections/62308/records/139830983' }] },
  joan_kapstein: { name: 'Joan Kapstein', initials: 'JK', rel: '1ST COUSIN TWICE REMOVED', branch: 'gerstein', gender: 'F' },
  shirley_roberts: { name: 'Shirley Hope Reeves', initials: 'SR', rel: 'GREAT AUNT/UNCLE', branch: 'reeves', gender: 'F', born: 'Feb 8, 1922, Providence, Rhode Island', died: 'Aug 14, 2018', notes: 'Unmarried. The earlier tree called her Shirley Hope Roberts (Cornwell). Born February 8, 1922, to Minna and Charles Reeves in Providence, Rhode Island. Oldest of eleven siblings. Graduated from Brown University. Lived in Saugatuck and Douglas, Michigan. Died August 14, 2018. The Holland Sentinel obituary names no spouse or children. Source: https://www.legacy.com/us/obituaries/hollandsentinel/name/shirley-reeves-obituary?id=10477290', sources: ['The Holland Sentinel'], links: [{ label: 'Obituary: Shirley Hope Reeves, 2018 (The Holland Sentinel / Legacy)', url: 'https://www.legacy.com/us/obituaries/hollandsentinel/name/shirley-reeves-obituary?id=10477290' }] },

  // Husband of Murray's sister Maxine Hoffman
  george_barber: { name: 'Gerson Barter', initials: 'GB', rel: 'RELATIVE', branch: 'hoffman', gender: 'M', born: 'Nov 19, 1918, Denver', died: 'Mar 26, 2012', notes: 'Earlier tree said George Barber. Obituaries and 23andMe use Barter. Confirmed WWII U.S. Army dental technician.', photo: 'photos/george_barber.jpg', photoSource: 'https://feldmanmortuary.com/tribute/details/2305/Gerson-Barter/obituary.html', sources: ['Intermountain Jewish News'], links: [{ label: 'Obituary of Gerson Barter (Feldman Mortuary)', url: 'https://feldmanmortuary.com/tribute/details/2305/Gerson-Barter/obituary.html' }, { label: 'Obituary of Gerson Barter (Intermountain Jewish News)', url: 'https://www.ijn.com/gerson-barter/' }] },


  // === GEN 3 - Great-Grandparents ===
  bertha_ketay: { name: 'Bertha Rose Ketay', initials: 'BK', rel: 'RELATIVE', branch: 'greenwald', gender: 'F', born: 'Mar 26, 1912, Peoria, IL', notes: 'Mother of Baruch Greenwald. Born March 26, 1912, in Peoria, Illinois. Ivy Steinberg\'s 2021 family chart gives the full name Bertha Rose Ketay.', sources: ['Ivy Steinberg family chart, 2021'] },
  frank_gw: { name: 'Frank Greenwald', initials: 'FG', rel: 'GREAT-GRANDFATHER', branch: 'greenwald', gender: 'M', born: 'Jan 6, 1905, Shepetovka', died: 'Dec 7, 1990', notes: 'Marriage license June 3, 1933, address 1398 Burd. Living in University City by 1939. Address 7020 Amherst Ave, University City, in 1953, and 7340 Amherst Ave in 1958. Partner with his brother Samuel in Schaeffer Produce Co. A marriage license published May 26, 1950 names Mrs. Bertha B. Raich, 5885A Wabada. The December 1990 notice names his wife as Bertha Greenwald. The tree keeps Bertha Ketay as Baruch\'s mother and does not treat Raich or Bertha Greenwald as a second name for her. Died December 7, 1990. Funeral December 9, 1990, via Berger Memorial. Buried at Chesed Shel Emeth Cemetery, 7500 Olive Street Road. Contributions to Shaare Zedek Synagogue. The obituary names children Gerald (Glenda) Greenwald, Susan Farkas, and Baruch (Ora) Greenwald, and 10 grandchildren. It names siblings Chaika Steinberg, Bertha Kantor, Bluma Greenwald, Samuel Greenwald, and Morris Greenwald, all late by December 1990. The 1928 St. Louis naturalization petition, certificate 17741, sworn September 10, 1928, is signed Froem Grunwald, with a pencil note to change the name to Frank Greenwald. It gives birth on January 6, 1905 in Sepetovka (Shepetovka), Russia. He sailed from Antwerp, Belgium on March 17, 1921 and arrived in New York on March 27, 1921 aboard the SS Kroonland. He was a paper carrier living at 5205 Gilmore Ave, St. Louis. The witness was Samuel Grunwald, merchant, 2920 Semple Ave. He operated Schaeffer Produce Co. on Third Street in downtown St. Louis with brother Sam until 1961, then ran a delicatessen in Peoria, Illinois until 1974. The 1940 WWII draft card, serial 3173, order 108, lists 6431 Cates Ave, telephone Delmar 1507, self-employed at 711 N. 3rd St., wholesale poultry. The 1940 census lists 6431 Cates Ave. The 1950 census lists him as widowed, living with brother Samuel and Ray at 7335 W Park Edge. The December 9, 1990 Post-Dispatch obituary names his five siblings: Chaika Steinberg, Bertha Kantor, Bluma, Samuel, and Morris. The 1930 census lists him, age 24, still at home with Ben and Kala at 5205 Gilmore Ave, St. Louis, the same address he gave on the 1928 naturalization petition. The census indexes the surname as Greenauld. The SS Lapland manifest lists Froim Grinwald, 15, sailing from Antwerp and arriving in New York on March 28, 1921, with father Boruch and sister Bluma, bound for brother Samuel at 2945 Dickson Street, St. Louis. The 1928 petition still names the SS Kroonland and March 27, 1921. The 1930 and 1931 city directories list Frank at 5205 Gilmore Avenue. On December 31, 1957, Frank Greenwald placed a greeting in the New York Shepetovker Young Men\'s Association 45th Anniversary Banquet booklet, PDF page 12: "Compliments of Mr. and Mrs. FRANK GREENWALD, 7020 AMHERST AVENUE, St. Louis 5, Mo." The same page carries St. Louis greetings from Mr. and Mrs. H. Kanter, Mr. and Mrs. Saul Hoffman, and Rev. and Mrs. S. Schor. The banquet was held Tuesday evening at the Hotel Empire, Broadway at 63rd Street, New York City. The greeting does not name Mrs. Greenwald.', sources: ['FamilySearch', 'St. Louis Post-Dispatch', 'St. Louis Jewish Light', 'U.S. WWII draft registration', '1930 United States Federal Census', '1940 United States Federal Census', '1950 United States Federal Census', 'SS Lapland passenger manifest, 1921', 'St. Louis city directories, 1930-1931', 'Shepetovker Young Men\'s Association 45th Anniversary Banquet booklet, 1957'], links: [{ label: '1930 census, 5205 Gilmore Ave, St. Louis', url: 'https://www.ancestry.com/search/collections/6224/records/3903764' }, { label: 'WWII draft card, Frank Greenwald', url: 'https://www.ancestry.com/search/collections/2238/records/15828500' }, { label: '1928 St. Louis naturalization petition, certificate 17741', url: 'https://www.familysearch.org/ark:/61903/1:1:68KR-K7YN' }, { label: '1928 St. Louis naturalization scan', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSTM-Y93X-S' }, { label: 'Obituary of brother-in-law David Weinhaus, 2007 (St. Louis Jewish Light)', url: 'https://stljewishlight.org/obituaries/in-memory-of-150/' }, { label: 'Son Gerald Greenwald profile (Prabook)', url: 'https://prabook.com/web/gerald.greenwald/1316209' }, { label: 'Marriage licenses, St. Louis Post-Dispatch, Jun 3, 1933', url: 'https://archive.org/details/per_st-louis-post-dispatch_1933-06-03_85_271/page/n16' }, { label: 'Obituary, St. Louis Post-Dispatch, Dec 9, 1990', url: 'https://www.newspapers.com/image/141281653/' }, { label: 'Obituary, St. Louis Jewish Light, Dec 12, 1990', url: 'https://www.newspapers.com/image/303432732/' }, { label: 'Marriage license, St. Louis Post-Dispatch, May 26, 1950', url: 'https://www.newspapers.com/image/138174542/' }, { label: '45th Anniversary Banquet booklet, Dec 31, 1957, PDF page 12 (Shepetovka Descendants)', url: 'https://drive.google.com/file/d/1U-hLRgZR7OppQyeITAlZFdadUGVV3VGi/view' }] },
  leah_w: { name: 'Leah Weinhaus', initials: 'LW', rel: 'GREAT-GRANDMOTHER', branch: 'weinhaus', gender: 'F', born: '1911', died: 'Apr 20, 1949, University City, Missouri', notes: 'Wife of Frank Greenwald and mother of Gerald and Suzann. Sister of Mrs. Esther Handsher and Dave Weinhaus. Esther is in the tree as Esther (Weinhaus) Handsher. Funeral from Berger Memorial. Buried at Chesed Shel Emeth Cemetery. Marriage license June 3, 1933, address 4639A Page. Missouri death certificate 17973, Ancestry record 60382/1236489, gives death on April 20, 1949, at home at 515 N. North & South Rd., University City, Missouri. The certificate lists age 38, printed a038, and names her parents as Gdalia Weinhaus and Sosia Kazdan. Cause of death is recurrent ovarian cancer, printed as Carcinoma of Ovary, duration 1 year 2 months, with intestinal obstruction. That is the same cancer recorded for her mother Soszia Kazdan Weinhaus in 1934. Born in 1911. The 1949 death certificate age of 38 fits that year.', sources: ['St. Louis Post-Dispatch', 'Missouri death certificate, 1949', 'Ivy Steinberg family chart, 2021'], links: [{ label: 'Obituary of brother David Weinhaus, 2007 (St. Louis Jewish Light)', url: 'https://stljewishlight.org/obituaries/in-memory-of-150/' }, { label: 'Son Gerald Greenwald profile (Prabook)', url: 'https://prabook.com/web/gerald.greenwald/1316209' }, { label: 'Death notice, St. Louis Post-Dispatch, Apr 20, 1949', url: 'https://archive.org/details/per_st-louis-post-dispatch_1949-04-20_101_225/page/n32' }, { label: 'Missouri death certificate, Leah Greenwald, no. 17973', url: 'https://www.ancestry.com/search/collections/60382/records/1236489' }, { label: 'Missouri Death Certificates, 1910-1975, Missouri Digital Heritage', url: 'https://s1.sos.mo.gov/Records/Archives/ArchivesMvc/DeathCertificates' }] },
  sidney_g: { name: 'Sidney Gerstein', initials: 'SG', rel: 'GREAT-GRANDFATHER', branch: 'gerstein', gender: 'M', born: 'Feb 16, 1910', died: 'Apr 13, 1973', notes: 'Birth name Schaika. Born February 16, 1910. The October 16, 1940 WWII draft card prints March 10, 1910, Russia, and that card date matches the death-certificate birth date. The tree keeps February 16, 1910. Named as Sarah Gerstein\'s husband and living in the November 4, 1958, Post-Dispatch notice. The January 5, 1958 engagement notice names his father as the late Sam Gerstein. In January 1926 he and his mother Feiga were living in Montreal, Canada. They were pre-examined in Montreal on August 28, 1926, on Form 524 head-tax Alien Certificate 542173, and entered the United States at Rouses Point, New York, on August 31, 1926, bound for St. Louis. The manifest remarks read "Son 16 yrs." Died April 13, 1973, age 64. Lived at 7427 Chamberlain, University City. Buried at Chesed Shel Emeth Cemetery, 7500 Olive Street Road. The notices name daughters Glenda Lee (Mrs. Gerald) Greenwald and Sally Ann (Mrs. Marc) Helfer. This is the University City Sidney Gerstein. The 1930 census lists him as head, age 21, with his mother Faren, the census spelling of Feiga, at 5108 Easton Ave, St. Louis. He immigrated in 1927, was still an alien, and worked as a grocery clerk. The October 16, 1940 draft card, serial 1973, lists 5791 Kingsbury, St. Louis, employer Rozelle Inc. at 6119 Bartiner, 6 feet, 185 pounds, brown hair, gray eyes, and next of kin wife Sarah Gerstein. The 1940 census lists the same Kingsbury address: Sidney 32, Sarah 28, Sally A 3, and Glendo, the census spelling of Glenda, 2, with a maid in the home. He was naturalized and a business owner. The 1950 census lists University City at 7421 Chamberlain Ave, indexed as Cham Herlain, with Sidney a wholesale drugs owner. A Newspapers.com index entry for July 13, 1958 is daughter Glenda\'s wedding notice, later at 7427 Chamberlain. The St. Louis Globe-Democrat of January 17, 1963, lists Sidney Gerstein as president of Rozelle Inc., 268 South Fourth Street, among new corporations.', sources: ['St. Louis Post-Dispatch', 'St. Louis Jewish Light', 'FamilySearch', 'U.S. border crossings from Canada', 'U.S. WWII draft registration', '1930 United States Federal Census', '1940 United States Federal Census', '1950 United States Federal Census', 'St. Louis Globe-Democrat'], links: [{ label: 'Montreal pre-examination and Rouses Point arrival, August 1926', url: 'https://www.ancestry.com/search/collections/2055/records/1202978' }, { label: 'WWII draft card, October 16, 1940', url: 'https://www.ancestry.com/search/collections/2238/records/15591520' }, { label: '1930 census, 5108 Easton Ave, St. Louis', url: 'https://www.ancestry.com/search/collections/6224/records/1353436' }, { label: '1940 census, 5791 Kingsbury Ave, St. Louis', url: 'https://www.ancestry.com/search/collections/2442/records/87257943' }, { label: '1950 census, University City, Chamberlain Ave', url: 'https://www.ancestry.com/search/collections/62308/records/139830983' }, { label: 'Death notice of wife Sarah (Eisenberg) Gerstein, St. Louis Post-Dispatch, Nov 4, 1958', url: 'https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-11-04_80_304/page/n17' }, { label: 'Death notice, St. Louis Post-Dispatch, Apr 15, 1973', url: 'https://www.newspapers.com/image/140681369/' }, { label: 'Obituary, St. Louis Jewish Light, Apr 25, 1973', url: 'https://www.newspapers.com/image/303654108/' }] },
  sarah_e: { name: 'Sarah Eisenberg', initials: 'SE', rel: 'GREAT-GRANDMOTHER', branch: 'eisenberg', gender: 'F', born: 'Jan 23, 1912, Russia', died: 'Nov 3, 1958, St. Louis, Missouri', notes: 'Born January 23, 1912, in Russia. Joseph Eisenberg\'s immigration papers also print January 10, 1912, in Rivne (Rowno), Ukraine. Beloved wife of Sidney Gerstein, mother of Sally Gerstein and Mrs. Glenda Greenwald, daughter of Fannie and the late Joseph Eisenberg, and sister of Adam Eisenberg. Died November 3, 1958, at age 46, at Jewish Hospital, St. Louis. Lived at 7427 Chamberlain Ave, University City. Missouri death certificate 58-041603 gives the cause as systemic lupus (Lupus Erythematosus Disseminata). Funeral from Rindskopf Chapel, 5212 Delmar Blvd. Buried at Chesed Shel Emeth Cemetery, St. Louis. The 1940 census lists her, age 28, with Sidney, Sally, and Glenda at 5791 Kingsbury Ave. The 1950 census lists the household in University City at 7421 Chamberlain Ave. Sidney\'s 1940 draft card names Mrs. Sarah Gerstein as next of kin.', sources: ['Missouri death certificate, 1958', 'St. Louis Post-Dispatch', '1940 United States Federal Census', '1950 United States Federal Census', 'U.S. WWII draft registration'], links: [{ label: 'Missouri death certificate, Sarah Gerstein, no. 58-041603', url: 'https://www.ancestry.com/search/collections/60382/records/62327282' }, { label: '1940 census, 5791 Kingsbury Ave, St. Louis', url: 'https://www.ancestry.com/search/collections/2442/records/87257943' }, { label: '1950 census, University City, Chamberlain Ave', url: 'https://www.ancestry.com/search/collections/62308/records/139830983' }, { label: 'Death notice, St. Louis Post-Dispatch, Nov 4, 1958', url: 'https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-11-04_80_304/page/n17' }, { label: 'Death notice, St. Louis Post-Dispatch, Nov 4, 1958 (Newspapers.com)', url: 'https://www.newspapers.com/image/139877346/' }] },
  hoffman_gf: { name: 'Meir Shmuel', initials: 'MS', rel: '2ND GREAT-GRANDFATHER', branch: 'hoffman', gender: 'M', notes: 'Father of Herschel (Harry W.) Hoffman and his three older brothers. Harry\'s Mount Nebo burial in Aurora is indexed on the JewishGen Online Worldwide Burial Registry as Hirsh Volf ben reb Meir Shmuel, died December 26, 1963. The earlier tree listed this father as Mr. Hoffman.', sources: ['JewishGen Online Worldwide Burial Registry'] },
  hoffman_gm: { name: 'Grischerl Gochrach', initials: 'GG', rel: '2ND GREAT-GRANDMOTHER', branch: 'hoffman', gender: 'F', notes: 'Mother of Herschel (Harry W.) Hoffman and his three older brothers. The June 1910 Baltimore passenger manifest for the SS Rhein names her Grischerl Gochrach of Breznitz ("Beszntice"), Volhynia, Russia. The earlier tree listed this mother as Mrs. Hoffman.', sources: ['Baltimore passenger lists, 1910'] },
  herschel_h: { name: 'Herschel (Harry W.) Hoffman', initials: 'HH', rel: 'GREAT-GRANDFATHER', branch: 'hoffman', gender: 'M', born: 'Mar 21, 1891, Dorashna, Russia', died: 'Dec 26, 1963, Denver, Colorado', former: 'Gochrach', notes: 'Harry (Herschel Wolf) Hoffman, born Hersch Gochroch / Gochrach. The 1924 Denver Declaration of Intention, number 10371, filed February 7, 1924, reads "Hersch Gochroch (also known as Harry Hoffman)." That original surname explains the family eulogy spelling Wolf/Hoch-Roch. Born March 21, 1891, in the Dorohoi/Dorashna area, Russia, as printed on the 1928 Naturalization Petition, number 6040. The 1924 petition also prints Barassnetse (Bereznitsa). Family memory calls the town "Berz-Niche, Belarus," from the pre-1917 Russian Empire. Bereznitsa (Bereżnica), Sarny district, Volhynia, is now Berezhnytsya, Ukraine. Mother Grischerl Gochrach of Breznitz ("Beszntice"), Volhynia. Father Meir Shmuel, named on the Mount Nebo burial as Hirsh Volf ben reb Meir Shmuel. Dr. Murray Hoffman\'s 2004 memoir names three older brothers. Arrived at Baltimore, not Ellis Island, in June 1910 aboard the SS Rhein from Bremen, age 19, last residence Jowel, Russia, bound for cousin Elie Ropilszik. Married Rose Tokarsky in Denver on December 17, 1919. The 1920 census lists a dry goods store at 3345 W Colfax, Denver. Later records list him as a salesman: 1924 and 1930 at 2533 Humboldt St, 1940 at 1653 Jackson St, and 1950 as a furniture-store salesman. Declaration of Intention 10371, February 7, 1924. Petition 6040, filed 1928 and completed 1929. The petition lists wife Rose and children Esther, born October 21, 1920 in Colorado, and Murray, born April 15, 1924 in Colorado. Esther is named on the petition and is not a separate person in the tree. Rose\'s birth is February 5, 1896, in Brooklyn, New York. Buried Mount Nebo Cemetery, Aurora, Colorado. Middle initial W. is on a JewishGen plaque for Harry W. Hoffman, died 1963. Wartime Town History (Community Context): Bereznitsa had an open ghetto of about 1,000 Jews established in May 1942. On August 26, 1942 residents were marched to Sarny and shot in forest pits near Tutowicze on August 27-28, 1942. If "Berz-Niche" was near Stolin, about 6,500 Jews of Stolin were murdered on September 11, 1942. Two surviving nephews wrote to Harry from a German DP camp after the war saying none of the rest of the family survived. Murray\'s memoir parenthetically guessed Auschwitz, though the August 1942 Sarny shootings are more likely if they remained in Bereznitsa. Naturalization records list him as Herch Gochroch, known as Harry Hoffman. He registered for the WWI draft on June 5, 1917 in Denver, at 1532 Mead, age 25, medium height, stout build, dark brown eyes, black hair, dependent mother in Russia, signed Harry Hoffman. His 1930 census line leaves the World War veteran columns blank, so the record shows registration only and no WWI service. The Intermountain Jewish News of January 3, 1964, lists Harry W. Hoffman, 71, of 5035 East Severn Place, died December 26, funeral December 27 at Feldman chapel, burial at Mount Nebo. Survivors named are wife Rose, daughter Mrs. Garson Barter, son Dr. Murray Hoffman, and four grandchildren. The Mount Nebo stone gives March 17, 1894 to December 26, 1963. The tree keeps March 21, 1891, the date on the 1928 naturalization petition. JewishGen has no Gochrach hit in Berezne itself. The closest Volhynia revision-list hit is Goykhrakh Borukh, son of Ios, in Rovno, 1881 to 1919, the district beside Berezne.', sources: ['1924 Denver Declaration of Intention', '1928 Denver naturalization petition', 'Baltimore passenger lists, 1910', 'Denver marriage records, 1919', '1920 United States Federal Census', '1930 United States Federal Census', '1940 United States Federal Census', '1950 United States Federal Census', 'U.S. WWI draft registration', 'FamilySearch', 'MyHeritage family site', 'BillionGraves', 'JewishGen Memorial Plaques Database', 'JewishGen Online Worldwide Burial Registry', 'Murray Hoffman memoir, 2004', 'Yad Vashem', 'Intermountain Jewish News', 'JewishGen'], links: [{ label: 'Baltimore passenger manifest, SS Rhein, June 1910', url: 'https://www.ancestry.com/search/collections/8679/records/357080' }, { label: 'Denver marriage to Rose Tokarsky, December 17, 1919', url: 'https://www.ancestry.com/search/collections/61366/records/183471' }, { label: '1929 Denver naturalization petition, certificate 6040', url: 'https://www.familysearch.org/ark:/61903/1:1:6P5D-FBDG' }, { label: '1929 Denver naturalization scan', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMY-39P8-4' }, { label: '1924 Denver naturalization petition, certificate 4283', url: 'https://www.familysearch.org/ark:/61903/1:1:6PG3-V28X' }, { label: '1924 Denver naturalization scan', url: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSMY-3984-K' }, { label: 'WWI draft registration, June 5, 1917', url: 'https://www.familysearch.org/ark:/61903/1:1:KZKZ-NGB' }, { label: 'Yad Vashem killing site: Bereznitsa, Sarny, Tutowicze', url: 'https://collections.yadvashem.org/en/untold-stories/killing-site/14679773' }] },
  rose_t: { name: 'Rose Tokarsky', initials: 'RT', rel: 'GREAT-GRANDMOTHER', branch: 'tolarsky', gender: 'F', born: 'Feb 5, 1896, Brooklyn, New York', died: 'Mar 2, 1981, Mount Nebo, Denver, Colorado', notes: 'Married Harry (Herschel) W. Hoffman in Denver on December 17, 1919. The 1910 census lists her as Rose, age 15, in Benjamin and Esther Tokarsky\'s household at 2715 Arapahoe St, Denver. Some lines on that page are indexed To Karsky. The Sunshine/Ginsberg Ancestry family tree, owned by Elizabeth Sunshine, tree 175879016, person 182672267274, is a member-tree lead rather than a primary document. That tree lists Rose born February 5, 1897 in New York City, with parents Benjamin Tokarsky and Esther Silverman. The 1900 Manhattan census lists Rose born in New York. Her March 13, 1981 Intermountain Jewish News notice and the Mount Nebo stone give February 5, 1896, Brooklyn. The tree now keeps Brooklyn. The 1981 notice says her father Benjamin Tokarsky founded the old 24th Street Shul, later Beth Joseph, and that she married Harry about 1919. She died March 2, 1981. The stone carries the same dates.', sources: ['MyHeritage family site', 'BillionGraves', 'Denver marriage records, 1919', '1910 United States Federal Census', 'Ancestry family tree lead, Sunshine/Ginsberg', '1900 United States Federal Census', 'Intermountain Jewish News'], links: [{ label: 'Denver marriage to Harry Hoffman, December 17, 1919', url: 'https://www.ancestry.com/search/collections/61366/records/183471' }, { label: '1910 census, 2715 Arapahoe St, Denver', url: 'https://www.ancestry.com/search/collections/7884/records/2000051' }, { label: 'Headstone, BillionGraves', url: 'https://billiongraves.com/grave/Rose-Hoffman-Tokarsky/35120606' }] },
  charles_r: { name: 'Charles Manes Reeves (former Kapstein)', initials: 'CR', rel: 'GREAT-GRANDFATHER', branch: 'reeves', gender: 'M', born: 'May 7, 1894, Fall River, Massachusetts', former: 'Charles Kaprel Kapstein', notes: 'Born Charles Kaprel Kapstein in May 1894 in Fall River, Massachusetts. The 1900 census lists the household at 167 Washington St, Fall River. The 1910 census lists 6 Wheaton St, Providence. Married Minna M. Connors / Cahners in Boston in 1921. The Massachusetts marriage index lists Kapstein, Charles R, Boston, 1921, volume 1, page 123, on a page headed Index to Marriages in Massachusetts 1921-1925. Grandma Eleanor Hoffman, their daughter, remembered 1921, and the index agrees. WWI veteran and wool merchant. The June 5, 1917 draft card names him Charles Reeves Kapstein, born May 7, 1894 in Massachusetts, living at 138 Congdon St, Providence, single, medium build, brown hair, blue eyes. Reeves was already sitting in the middle. The 1930 census lists the family as Kapstein at 546 Pearl St, Stoughton, Massachusetts. Around 1938, as Charles and Minna began building Oceanside Village in Old Orchard Beach, Maine, they put Reeves out front as the family surname. Grandma Eleanor says they did it for business, because antisemitism in Maine made a Jewish-sounding name a liability. Manes, a name shared with his mother Rose\'s Manes relatives, became the new middle name. The 1940 census lists them as Reeves on East Grand Ave, Old Orchard Beach, Maine, with 10 children including 7-year-old Elinor S. ("Honey"). The 1942 WWII draft card names him Charles Manes Reeves, born May 7, 1894 in Fall River, living at 24 Stimson Ave, Providence, next of kin Mrs. M. C. Reeves, employer self at 40 Sprague Street. The 1950 census lists 24 Stimson Ave, Providence. Grandma Eleanor still has a town hall property paper that carries the older Kapstein name. Named as Minna\'s surviving husband in April 1974, and as the late Charles Reeves in William\'s February 1998 obituary. An exact death date has not been found. Confirmed WWI U.S. Army veteran. The Rhode Island State Archives card names him Kapstein Charles R___, with Reeves handwritten in red above the name line. Army serial number 4,144,686. Residence 138 Congdon St, Providence, RI. Born May 7, 1894 in Fall River, MA. Inducted August 26, 1918 by Local Board 2, Providence, RI. Served in the 152nd Depot Brigade to December 6, 1918, and in Motorcycle Company, 330th Motor Transport Corps until discharge. Promoted to Private First Class on October 16, 1918 and Corporal on November 13, 1918. Stateside service, with no overseas service and no wounds. Honorably discharged on demobilization December 30, 1918. The Boston marriage register, number 1592, and the matching license record the wedding on April 9, 1921, by Joseph A. Cahalan, Justice of the Peace. Charles R. Kapstein was 26, a wool dealer, born in Fall River, living in Providence, parents Max J. Kapstein and Rose Manes. The Portland Press Herald of June 4, 1938, covers the family summer at Old Orchard Beach while Minna finished Portia Law School. Later Maine items follow the Oceanside years: Reeves children at the Old Orchard High prom on June 3, 1939, and the April 1940 storm that undermined the Surf Street camps.', sources: ['1900 United States Federal Census', '1910 United States Federal Census', '1930 United States Federal Census', '1940 United States Federal Census', '1950 United States Federal Census', 'U.S. WWI draft registration', 'U.S. WWII draft registration', 'Massachusetts marriage index, 1921', 'Rhode Island Jewish Historical Association', 'Rhode Island State Archives', 'Eleanor (Honey) Hoffman, oral history, Dec 26, 2026', 'Boston marriage register, 1921', 'Portland Press Herald', 'Biddeford-Saco Journal'], links: [{ label: 'WWI draft card, Charles Reeves Kapstein, June 5, 1917', url: 'https://www.ancestry.com/search/collections/6482/records/10923075' }, { label: 'WWII draft card, Charles Manes Reeves, 1942', url: 'https://www.ancestry.com/search/collections/1002/records/431044' }, { label: 'WWI Statement of Military Service: "Kapstein, Charles Reeves" (Rhode Island State Archives)', url: 'https://sosri.access.preservica.com/uncategorized/IO_f42b9dbd-6f0c-42a3-b09c-0f3cc1f70ad4/' }, { label: 'Obituary of son Bruce Manning Reeves, 2024 (Central Maine)', url: 'https://www.centralmaine.com/2024/09/24/obituarybruce-manning-reeves-2/' }, { label: 'Obituary of daughter Dorris (Reeves) Berger, 2016 (Brezniak)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/dorris-reeves-berger/' }, { label: 'Obituary of wife Minna Reeves, 1974 (Rhode Island Jewish Historical Association)', url: 'https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20Minna.pdf' }, { label: 'Obituary of son William E. Reeves, 1998 (Rhode Island Jewish Historical Association)', url: 'https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf' }] },
  minnie_c: { name: 'Minna Cahners', initials: 'MC', rel: 'GREAT-GRANDPARENT', branch: 'cohens', gender: 'F', born: 'Oct 1897, Russia', died: 'Apr 8, 1974, Providence, Rhode Island', notes: 'The 1900 Stoughton, Massachusetts census lists her as Minnie, age 2, born October 1897 in Russia, arrived 1897. Her 1974 obituary says she was born in Liverpool, England, of American parents. Grandma Eleanor Hoffman, her daughter, told the family story on December 26, 2026: Minna was born at sea, on a ship sailing from America back to Europe, and that ship landed in Liverpool. That is why the obituary says Liverpool, while the census clerk wrote Russia. Age 75 at death. Lived at 24 Stimson Ave, Providence. Married Charles Kapstein in Boston in 1921. The Massachusetts marriage index, volume 1, page 123, uses the surname Connors. Grandma Eleanor remembered 1921, and the index page is headed 1921-1925. Son Channing Saul Reeves\'s New Hampshire birth record gives her maiden name as Cahners. The 1974 obituary names her parents as Samuel and Cecelia Connors. The tree keeps Cahners and Celia, the spellings Max confirmed. Buried at Sharon Memorial Park, Sharon, Massachusetts. Funeral at Sugarman Memorial Chapel, 158 Hope St. Law degrees from Portia Law School. Unsuccessful candidate for the Maine state senate in 1940. Golden wedding anniversary in 1971. Active in the Girl Scouts, Alliance Francaise, and League of Women Voters. Mother of 11 children. The 1920 Stoughton census lists Celia Connors, 49, a widow, and daughter Minnie, 21, a saleslady, at 546 Pearl Street. Minnie immigrated in 1897. The Boston marriage register, number 1592, page 123, records the wedding on April 9, 1921: bride Minna M. Connors, 22, born in Russia, at home at 119 Homestead Street, Boston, parents Samuel Connors and Celia Kopit. The Portland Press Herald of June 4, 1938, tells the next chapter. Mrs. Charles M. Reeves, mother of ten in that headline, had earned a Bachelor of Laws from Portia Law School in 1936 and was about to receive a Master of Laws. Charles had coaxed her for five years. She registered at Portia in September 1932, stepped away for Eleanor in February 1933, returned that September, and paused again when June was born on June 14, 1934. The article says she was born in Stoughton. The family story, and Honey\'s telling, is that Minna was born at sea on a British vessel that landed in Liverpool. Births at sea were entered in the UK GRO Marine Register, which is why a FreeBMD search of English district births for 1896 to 1899 finds no Minna Connors, Connor, or Cahners. JewishGen revision-list hits for Kopit in Odessa include the 1857 household of Kapit, David son of Mordko.', sources: ['1900 United States Federal Census', 'Massachusetts marriage index, 1921', 'Rhode Island Jewish Historical Association', 'The Evening Bulletin', 'Eleanor (Honey) Hoffman, oral history, Dec 26, 2026', '1920 United States Federal Census', 'Boston marriage register, 1921', 'Portland Press Herald', 'JewishGen', 'UK GRO Marine Register'], links: [{ label: 'Obituary of son Bruce Manning Reeves, 2024 (Central Maine)', url: 'https://www.centralmaine.com/2024/09/24/obituarybruce-manning-reeves-2/' }, { label: 'Obituary of daughter Dorris (Reeves) Berger, 2016 (Brezniak)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/dorris-reeves-berger/' }, { label: 'Obituary: Mrs. Charles Reeves, Women\'s Leader, Dies, 1974 (Rhode Island Jewish Historical Association)', url: 'https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20Minna.pdf' }, { label: 'Paid memorial notice, New York Times, Feb 15, 1998', url: 'https://web.archive.org/web/20150527082003/http://www.nytimes.com/1998/02/15/classified/paid-notice-memorials-reeves-minna.html' }, { label: 'Boston marriage register, April 9, 1921, no. 1592', url: 'https://www.familysearch.org/search/collection/1675354' }] },

  // Siblings of Frank Greenwald (children of Boruch & Keila)
  samuel_gw: { name: 'Samuel Greenwald', initials: 'SG', rel: '2ND GREAT AUNT/UNCLE', branch: 'greenwald', gender: 'M', born: 'Nov 28, 1896, Russia', died: 'Jul 23, 1959', notes: 'Died July 23, 1959, at age 62, of a heart ailment at Jewish Hospital. The July 23 notice prints that date, and the same day\'s obituary says he died today. Lived at 5904 Enright Ave. Husband of Ray Appleman, named as the late Ray in the 1959 notices. Bought Schaeffer Produce Co. about 1924 and later ran it with his brother Frank. Daughters Dorothy (Mrs. Jules S. Levison) and Marion (Mrs. Norman Kling). Member of Jerome L. Goldman Post No. 96 American Legion and Missouri Lodge No. 22 B\'nai B\'rith. Buried at Chesed Shel Emeth Cemetery. His 1959 Missouri death certificate, number 26699, marks Ever in U.S. Armed Forces as Yes, for WWI. The 1959 death notice lists him as a member of Jerome L. Goldman Post No. 96 of the American Legion. He bought Schaeffer Produce Co. around 1924 and later partnered with brother Frank. The 1920 census lists Samuel Greenwald, 22, an egg candler, and Bertha, 24, a neckwear worker, as roomers at 2945 Dickson Street, St. Louis, with the Goodman family. That is the Dickson address Boruch named on the 1921 Lapland manifest. The U.S. Veterans Administration Master Index, 1917 to 1940, lists Samuel Greenwald, born November 28, 1896 in Russia, of St. Louis. The record type is Military Service, with military date January 3, 1919, and death on July 23, 1959. The WWI draft registration card lists him at 2724 Stoddard, St. Louis, with relative Beckie Greenwald.', sources: ['Missouri death certificate, 1959', 'St. Louis Post-Dispatch', '1920 United States Federal Census', 'U.S. Veterans Administration Master Index, 1917-1940', 'U.S. WWI draft registration'], links: [{ label: '1920 census index, Samuel Greenwald, 2945 Dickson St, St. Louis', url: 'https://www.ancestry.com/search/collections/6061/records/109183295' }, { label: 'Obituary, St. Louis Post-Dispatch, Jul 23, 1959', url: 'https://archive.org/details/per_st-louis-post-dispatch_1959-07-23_81_187/page/n18' }, { label: 'Death notice, St. Louis Post-Dispatch, Jul 23, 1959', url: 'https://archive.org/details/per_st-louis-post-dispatch_1959-07-23_81_187/page/n23' }, { label: 'Obituary, St. Louis Post-Dispatch, Jul 23, 1959 (Newspapers.com)', url: 'https://www.newspapers.com/image/140478790/' }, { label: 'U.S. Veterans Administration Master Index, Samuel Greenwald, military service Jan 3, 1919', url: 'https://www.ancestry.com/search/collections/61861/records/2595064' }, { label: 'WWI draft card, Samuel Greenwald, 2724 Stoddard, St. Louis', url: 'https://www.ancestry.com/search/collections/6482/records/32346075' }] },
  morris_gw: { name: 'Morris Greenwald', initials: 'MG', rel: '2ND GREAT UNCLE', branch: 'greenwald', gender: 'M', born: 'Feb 25, 1901', died: '1986', former: 'Grinwald', notes: 'Grinwald was the family name before Ellis Island. His surname is Greenwald. Born February 25, 1901. Died in 1986. Frank Greenwald\'s December 1990 obituary names him as a late brother. The 1930 census lists Morris, age 28, in Ben and Kala\'s household at 5205 Gilmore Ave, St. Louis. The 1930 and 1931 St. Louis city directories list Morris at 5205 Gilmore Avenue with Ben and Keila.', sources: ['1930 United States Federal Census', 'St. Louis city directories, 1930-1931', 'Ivy Steinberg family chart, 2021'] },
  belle_erlich: { name: 'Belle (Ehrlich) Greenwald', initials: 'BE', rel: 'RELATIVE', branch: 'greenwald', gender: 'F', born: '1908', died: '1967', notes: 'Maiden name Ehrlich, also written Erlich. Morris Greenwald\'s wife, and the mother of Kay and Betty. Born in 1908. Died in 1967. Baruch names her Belle. An earlier reading called her Bertha Kantor; that name belongs to Boruch and Keila\'s daughter.', sources: ['Ivy Steinberg family chart, 2021'] },
  hyman_kantor: { name: 'Hyman Kantor', initials: 'HK', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', born: '1893', died: '1974', notes: 'Husband of Bertha (Greenwald) Kantor and father of Nathan. BillionGraves lists Hyman Kanter, 1893 to 1974, at Chesed Shel Emeth Cemetery, University City, Missouri. The Hebrew inscription reads חיים נחום ב"ר נתן שרגא, Chaim Nachum, son of Reb Natan Shraga.', sources: ['BillionGraves'], links: [{ label: 'Headstone of wife Bertha Kanter, BillionGraves', url: 'https://billiongraves.com/grave/Bertha-Kantr/692515' }] },
  bertha_kutep: { name: 'Bertha (Greenwald) Kantor', initials: 'BK', rel: '2ND GREAT AUNT', branch: 'greenwald', gender: 'F', born: '1895', died: '1984', notes: 'Boruch and Keila\'s daughter, Frank\'s sister, and Nathan Kantor\'s mother. Baruch names her husband as Hyman Kantor. The 1936 notice prints Mrs. Bertha Kanter, and the 1959 notice prints Mrs. Bertha Kantor. Frank Greenwald\'s December 1990 obituary names her as a late sister. The 1930 census lists daughter Bertha Kenter, age 38, a seamstress, back in Ben and Kala\'s household at 5205 Gilmore Ave, with her son Nathan, age 4. BillionGraves lists Bertha Kantr, 1895 to 1984, at Chesed Shel Emeth Cemetery, University City, Missouri. Find a Grave lists the same burial as Bertha Greenwald Kanter, born August 14, 1895, died May 1984, Block 49. The Hebrew inscription reads בילה בת ר\' ברוך, Beila, daughter of Reb Baruch, died 27 Iyar 5744.', sources: ['BillionGraves', 'Find a Grave'], links: [{ label: 'Headstone, BillionGraves', url: 'https://billiongraves.com/grave/Bertha-Kantr/692515' }] },
  abe_steinberg: { name: 'Abraham Steinberg', initials: 'AS', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', born: 'Aug 22, 1885', died: '1974', notes: 'Husband of Ida (Chaika) (Greenwald) Steinberg and father of Meyer, Sol, and Esther. Born August 22, 1885. Died in 1974.', sources: ['Ivy Steinberg family chart, 2021'] },
  chaika_steinberg: { name: 'Ida (Chaika) (Greenwald) Steinberg', initials: 'IS', rel: '2ND GREAT AUNT/UNCLE', branch: 'greenwald', gender: 'F', born: 'abt. 1887', died: '1972', notes: 'Boruch and Keila\'s daughter, and Frank\'s sister. Born about 1887. Died in 1972. Baruch names her husband as Abe Steinberg. The 1936 and 1959 notices print this sister as Mrs. Ida Steinberg. Frank Greenwald\'s December 1990 obituary names Chaika Steinberg as a late sister. Daughter Ida\'s 1972 Missouri death certificate is already cited on Keila\'s card.', sources: ['Ivy Steinberg family chart, 2021', 'St. Louis Post-Dispatch'] },
  bluma_gw: { name: 'Bluma Greenwald', initials: 'BG', rel: '2ND GREAT AUNT', branch: 'greenwald', gender: 'F', born: '1897', died: '1983', notes: 'Never wed. Born in 1897. Died in 1983. Frank Greenwald\'s December 1990 obituary names her as a late sister. The 1930 census lists Blume, age 35 and single, in Ben and Kala\'s household at 5205 Gilmore Ave, St. Louis. The SS Lapland manifest lists Bluma Grinwald, 22, arriving in New York on March 28, 1921, with father Boruch and brother Froim.', sources: ['SS Lapland passenger manifest, 1921', 'Ivy Steinberg family chart, 2021'] },

  // Siblings of Leah Weinhaus (children of Gedalyah & Sonya)
  chaika_goldberg: { name: 'Chaika Goldberg', initials: 'CG', rel: '2ND GREAT AUNT/UNCLE', branch: 'weinhaus', gender: 'F' },
  esther_handsher: { name: 'Esther (Weinhaus) Handsher', initials: 'EH', rel: '2ND GREAT AUNT', branch: 'weinhaus', gender: 'F', born: 'Circa 1913', died: 'Mar 20, 1973', notes: 'Leah Weinhaus Greenwald\'s sister, named Mrs. Esther Handsher in Leah\'s April 20, 1949 notice. Died March 20, 1973, age 59. The April 1973 notice gives 633A Canterbury. Graveside service March 22 at Chesed Shel Emeth Cemetery, 7500 Olive Street Road. The March 21, 1973 St. Louis Post-Dispatch death notice names only Esther. It lists her as the beloved mother of Gary, Sandra and David Handsher, and the dear sister of Dave Weinhaus. David Handsher in that notice is her son, born August 11, 1948, not her husband. Only Esther died on March 20, 1973. The notices confirm she was a Weinhaus by birth and a sister of Dave Weinhaus. David Weinhaus is in the tree. Children Gary, Sandra, and David Handsher are in the tree. Source: https://www.newspapers.com/image/140227068/', sources: ['St. Louis Post-Dispatch', 'St. Louis Jewish Light'], links: [{ label: 'Death notice, St. Louis Post-Dispatch, Mar 21, 1973', url: 'https://www.newspapers.com/image/140227068/' }, { label: 'Obituary, St. Louis Jewish Light, Apr 4, 1973', url: 'https://www.newspapers.com/image/303650524/' }] },
  gary_handsher: { name: 'Gary Handsher', initials: 'GH', rel: '1ST COUSIN TWICE REMOVED', branch: 'weinhaus', gender: 'M', notes: 'Son of Esther (Weinhaus) Handsher, and brother of Sandra and David Handsher. The March 21, 1973 St. Louis Post-Dispatch death notice names Esther as the beloved mother of Gary, Sandra and David Handsher. The April 4, 1973 Jewish Light notice names her as mother of Gary, Sandra and David Handsher. No dates were given. Source: https://www.newspapers.com/image/140227068/', sources: ['St. Louis Post-Dispatch', 'St. Louis Jewish Light'], links: [{ label: 'Death notice of mother Esther Handsher, St. Louis Post-Dispatch, Mar 21, 1973', url: 'https://www.newspapers.com/image/140227068/' }, { label: 'Obituary of mother Esther Handsher, St. Louis Jewish Light, Apr 4, 1973', url: 'https://www.newspapers.com/image/303650524/' }] },
  sandra_handsher: { name: 'Sandra Handsher', initials: 'SH', rel: '1ST COUSIN TWICE REMOVED', branch: 'weinhaus', gender: 'F', notes: 'Daughter of Esther (Weinhaus) Handsher, and sister of Gary and David Handsher. The March 21, 1973 St. Louis Post-Dispatch death notice names Esther as the beloved mother of Gary, Sandra and David Handsher. The April 4, 1973 Jewish Light notice names her as mother of Gary, Sandra and David Handsher. No dates were given. Source: https://www.newspapers.com/image/140227068/', sources: ['St. Louis Post-Dispatch', 'St. Louis Jewish Light'], links: [{ label: 'Death notice of mother Esther Handsher, St. Louis Post-Dispatch, Mar 21, 1973', url: 'https://www.newspapers.com/image/140227068/' }, { label: 'Obituary of mother Esther Handsher, St. Louis Jewish Light, Apr 4, 1973', url: 'https://www.newspapers.com/image/303650524/' }] },
  david_handsher: { name: 'David Handsher', initials: 'DH', rel: '1ST COUSIN TWICE REMOVED', branch: 'weinhaus', gender: 'M', born: 'Aug 11, 1948', notes: 'Son of Esther (Weinhaus) Handsher. Born August 11, 1948. The March 21, 1973 St. Louis Post-Dispatch death notice and the April 4, 1973 Jewish Light notice name him as Esther\'s son, with Gary and Sandra. He is not Esther\'s husband. Those notices do not give a death date for him.', sources: ['St. Louis Post-Dispatch', 'St. Louis Jewish Light'], links: [{ label: 'Death notice of mother Esther Handsher, St. Louis Post-Dispatch, Mar 21, 1973', url: 'https://www.newspapers.com/image/140227068/' }, { label: 'Obituary of mother Esther Handsher, St. Louis Jewish Light, Apr 4, 1973', url: 'https://www.newspapers.com/image/303650524/' }] },

  // Bela (Weinhaus) Berdowska and the Montreal / Toronto Berdowski branch
  bela_berdowski: { name: 'Bela (Beila, Bejla) (Weinhaus) Berdowska', initials: 'BB', rel: '2ND GREAT AUNT', branch: 'weinhaus', gender: 'F', born: '1906 (June 28, 1906 on 1951 IRO roll; Aug 15, 1898 on Gedaliah\'s 1927 petition; 1902 on 1945 Lodz list)', died: 'Apr 8, 1969, Montreal, Quebec', notes: 'Daughter of Gedalyah and Soszia Weinhaus of Lida, and sister of Leah (Weinhaus) Greenwald. Left behind in Lida when her mother sailed in 1928. Survived the war with husband Gesiel and son Ajzyk. Registered in Lodz in July 1945 and in Italian UNRRA DP camps IT 34 and IT 36 at Santa Cesarea and Modena, where she submitted JDC Rome/CLI tracing cards L 153263, L 151543, L 149977, and L 151521 searching for Leah Greenwald (4624 Evans Ave., St. Louis) and Esther Weinhaus Handsher. Sailed March 27, 1951 from Bremerhaven on USS General M. B. Stewart (IRO roll 81676046, Scheme Close Relatives), arriving Halifax March 31, 1951, at Pier 21. Settled in Montreal. Buried April 11, 1969 at Baron de Hirsch Cemetery, Hebrew Sick Benefit Assoc. (A) #2, line 62, grave 1933. The cemetery index lists Beila Berdowski, 1906 to 1969. Hebrew stone: Beila bat R. Gedaliah, 20 Nisan 5729. JewishGen Lida revision lists from 1818 to 1874, and a 1905 family list, follow a Berdowski line from Notko son of Mordukh, who died in 1831, to Iankel son of Notko, then Shlioma son of Iankel, who died October 4, 1909 in Lida, and his brother Beniamin. The 1929 Lida business directory lists B. Berdowski, groceries on Policyjna Street, and G. Berdowski, dry goods on Krzywa Street. JRI-Poland\'s Lodz Survivors list for 1939, with a Lida address, names Grzegorz Berdowski born 1897, Bela born 1902, and Ajzyk born 1929. Yad Vashem\'s 1945 Jewish Agency survivor register in Lodz lists Bela Berdowska, Ajzyk Berdowski, and Grzegorz Berdowski as survivors, ids 6125911, 6125912, and 6125913.', sources: ['Baron de Hirsch cemetery index', 'IRO passenger roll, 1951', 'Pier 21', 'JewishGen', 'JRI-Poland', 'Yad Vashem'], links: [{ label: 'Baron de Hirsch index: Berdowski', url: 'https://perlman.ca/viewer.cgi?dir=bdh/C1a&prefix=C1a_&padnum=4&cid=&q=Fullname=berdowski' }, { label: 'Headstone: Beila Berdowski', url: 'https://perlman.ca/bdh/C1a/Images/C1a_3028.jpg' }, { label: 'Pier 21 ship: General M. B. Stewart', url: 'https://pier21.ca/general-m-b-stewart-8' }, { label: 'Yad Vashem: Bela Berdowska, survivor register', url: 'https://collections.yadvashem.org/en/names/6125911' }, { label: 'Yad Vashem: Ajzyk Berdowski, survivor register', url: 'https://collections.yadvashem.org/en/names/6125912' }, { label: 'Yad Vashem: Grzegorz Berdowski, survivor register', url: 'https://collections.yadvashem.org/en/names/6125913' }] },
  gesiel_berdowski: { name: 'Gesiel (Getzel, Gesel, Grzegorz) Berdowski', initials: 'GB', rel: 'RELATIVE', branch: 'weinhaus', gender: 'M', born: '1897 (Jan 1, 1897 on 1951 roll; 1898 on cemetery index), Lida / Bialystok', died: 'May 6, 1974, Montreal, Quebec', notes: 'Husband of Bela, watchmaker, son of Eisik (Yitzchak) and Rachel. Yad Vashem partisan lists 11161522 and 10662241 record Grigori/Grigoriy Berdovski in the Iskra detachment (Kirov brigade) 1942-1944. Buried May 7, 1974 beside Bela at Baron de Hirsch Cemetery, line 62, grave 1934. The cemetery index lists Gesiel Berdowski, 1898 to 1974. Hebrew stone: Getzel bar R. Yitzchak, 14 Iyar 5734. JRI-Poland\'s Lodz Survivors list names Grzegorz Berdowski, born 1897, with a Lida address. Yad Vashem survivor register id 6125913 lists Grzegorz Berdowski in Lodz in 1945.', sources: ['Baron de Hirsch cemetery index', 'Yad Vashem', 'JRI-Poland'], links: [{ label: 'Headstone: Gesiel Berdowski', url: 'https://perlman.ca/bdh/C1a/Images/C1a_3027.jpg' }] },
  isaac_berdowski: { name: 'Isaac (Ajzyk, Ajzik, Eisig) Berdowski', initials: 'IB', rel: '1ST COUSIN TWICE REMOVED', branch: 'weinhaus', gender: 'M', born: 'Aug 1, 1928 (stone & cemetery index; Aug 1, 1929 on 1951 IRO roll), Bialystok', died: 'Jan 25, 2009, Montreal, Quebec', notes: 'Son of Bela and Gesiel. Gerald Greenwald\'s first cousin. Knitter on the 1951 IRO roll. Later a Montreal garment executive at Maxray Clothes Manufacturing Ltd. and president of Les Confections Apex Inc. Died January 25, 2009. The January 27, 2009 Montreal Gazette notice names wife Rita Wapia, sons Max, Alan (Alane), and Andy (Joelle), and grandchildren Hannah, Noah, Sarah, Ethan, Gary, Bailey, and Ashley. The notice does not say which son is the parent of each grandchild. Aunt Suzanne Greenwald (Dec 2026) identified the parents: Hannah and Noah are Max\'s children; Sarah and Ethan are Alan\'s; Gary, Bailey, and Ashley are Andy\'s. Buried January 27, 2009 at Kehal Israel Memorial Park, Dollard-des-Ormeaux, Beth Ora section, line 16, grave 60. Hebrew stone: Yitzchak bar R. Getzel. JRI-Poland\'s Lodz Survivors list names Ajzyk Berdowski, born 1929, with a Lida address. Yad Vashem survivor register id 6125912 lists Ajzyk Berdowski in Lodz in 1945.', sources: ['Montreal Gazette', 'Kehal Israel cemetery index', 'JRI-Poland', 'Aunt Suzanne Greenwald'], links: [{ label: 'Obituary: Isaac Berdowski, Montreal Gazette, Jan 27, 2009', url: 'https://www.federationgenealogie.qc.ca/avis/438575' }, { label: 'Kehal Israel index: Berdowski', url: 'https://perlman.ca/viewer.cgi?dir=KI/BOc&q=Fullname=berdowski' }] },
  rita_berdowski: { name: 'Rita (Wapia) Berdowski', initials: 'RB', rel: 'RELATIVE', branch: 'weinhaus', gender: 'F', born: 'Jul 3, 1935', died: 'Nov 21, 2020', notes: 'Wife of Isaac Berdowski. Maiden name Wapia. Isaac\'s 2009 notice names her Rita Wapia. Buried November 24, 2020 beside Isaac at Kehal Israel Memorial Park, Beth Ora section, line 16, grave 58.', sources: ['Montreal Gazette', 'Kehal Israel cemetery index'], links: [{ label: 'Kehal Israel index: Berdowski', url: 'https://perlman.ca/viewer.cgi?dir=KI/BOc&q=Fullname=berdowski' }] },
  max_berdowski: { name: 'Max (Maxwell) Berdowski', initials: 'MB', rel: '2ND COUSIN ONCE REMOVED', branch: 'weinhaus', gender: 'M', notes: 'Son of Isaac and Rita Berdowski, named in Isaac\'s 2009 Montreal Gazette obituary. Father of Hannah and Noah Berdowski, per Aunt Suzanne Greenwald (Dec 2026). No dates were given.', sources: ['Aunt Suzanne Greenwald'] },
  alan_berdowski: { name: 'Alan Berdowski', initials: 'AB', rel: '2ND COUSIN ONCE REMOVED', branch: 'weinhaus', gender: 'M', notes: 'Son of Isaac and Rita Berdowski, named with wife Alane in Isaac\'s 2009 obituary. Father of Sarah and Ethan Berdowski, per Aunt Suzanne Greenwald (Dec 2026). No dates were given.', sources: ['Aunt Suzanne Greenwald'] },
  alane_berdowski: { name: 'Alane Berdowski', initials: 'AB', rel: 'RELATIVE', branch: 'weinhaus', gender: 'F', notes: 'Wife of Alan Berdowski. No dates were given.' },
  andy_berdowski: { name: 'Andy (Andrew) Berdowski', initials: 'AB', rel: '2ND COUSIN ONCE REMOVED', branch: 'weinhaus', gender: 'M', notes: 'Son of Isaac and Rita Berdowski, named with wife Joelle in Isaac\'s 2009 obituary. Father of Gary, Bailey, and Ashley Berdowski, per Aunt Suzanne Greenwald (Dec 2026). Director of Apex Garment 2000 Inc. / Les Confections Apex 2000 Inc. No dates were given. LinkedIn lists him as Andrew Berdowski. Of Greater Montreal, QC. President at Traxide Global, an importer, November 2011 to present. Earlier Montreal roles at Garita Enterprises, 2009 to 2015; Beyond the Rack, 2013 to 2014; and Apex Garment, 1998 to 2012. Education: McGill University. LinkedIn mutual connections include Gary Berdowski. No birth date is recorded here.', sources: ['LinkedIn', 'Aunt Suzanne Greenwald'], links: [{ label: 'LinkedIn: Andrew Berdowski', url: 'https://www.linkedin.com/in/andrew-berdowski-7823b26/' }] },
  joelle_berdowski: { name: 'Joelle Berdowski', initials: 'JB', rel: 'RELATIVE', branch: 'weinhaus', gender: 'F', notes: 'Wife of Andy Berdowski. No dates were given.' },
  hannah_berdowski: { name: 'Hannah Berdowski', initials: 'HB', rel: '3RD COUSIN', branch: 'weinhaus', gender: 'F', notes: 'Daughter of Max (Maxwell) Berdowski and grandchild of Isaac and Rita Berdowski, named in Isaac\'s January 27, 2009 Montreal Gazette obituary. Aunt Suzanne Greenwald (Dec 2026) identified Max as the parent.', sources: ['Aunt Suzanne Greenwald'] },
  noah_berdowski: { name: 'Noah Berdowski', initials: 'NB', rel: '3RD COUSIN', branch: 'weinhaus', gender: 'M', notes: 'Son of Max (Maxwell) Berdowski and grandchild of Isaac and Rita Berdowski, named in Isaac\'s January 27, 2009 Montreal Gazette obituary. Aunt Suzanne Greenwald (Dec 2026) identified Max as the parent.', sources: ['Aunt Suzanne Greenwald'] },
  sarah_berdowski: { name: 'Sarah Berdowski', initials: 'SB', rel: '3RD COUSIN', branch: 'weinhaus', gender: 'F', notes: 'Daughter of Alan Berdowski and grandchild of Isaac and Rita Berdowski, named in Isaac\'s January 27, 2009 Montreal Gazette obituary. The tree keeps the spelling Sarah, matching that notice. Aunt Suzanne Greenwald (Dec 2026) identified Alan as the parent. Of Canada. University of Toronto, sustainability. Associated with Ontario Teachers\' Pension Plan. LinkedIn mutual connections include Gary Berdowski. No birth date is recorded here.', sources: ['LinkedIn', 'Aunt Suzanne Greenwald'], links: [{ label: 'LinkedIn: Sarah Berdowski', url: 'https://www.linkedin.com/in/s-berdowski/' }] },
  ethan_berdowski: { name: 'Ethan Berdowski', initials: 'EB', rel: '3RD COUSIN', branch: 'weinhaus', gender: 'M', notes: 'Son of Alan Berdowski and grandchild of Isaac and Rita Berdowski, named in Isaac\'s January 27, 2009 Montreal Gazette obituary. Aunt Suzanne Greenwald (Dec 2026) identified Alan as the parent.', sources: ['Aunt Suzanne Greenwald'] },
  gary_berdowski: { name: 'Gary Berdowski', initials: 'GB', rel: '3RD COUSIN', branch: 'weinhaus', gender: 'M', notes: 'Son of Andy (Andrew) Berdowski and grandchild of Isaac and Rita Berdowski, named in Isaac\'s January 27, 2009 Montreal Gazette obituary. Aunt Suzanne Greenwald (Dec 2026) identified Andy as the parent.', sources: ['Aunt Suzanne Greenwald'] },
  bailey_berdowski: { name: 'Bailey Berdowski', initials: 'BB', rel: '3RD COUSIN', branch: 'weinhaus', gender: 'F', notes: 'Daughter of Andy (Andrew) Berdowski and grandchild of Isaac and Rita Berdowski, named in Isaac\'s January 27, 2009 Montreal Gazette obituary. Aunt Suzanne Greenwald (Dec 2026) identified Andy as the parent.', sources: ['Aunt Suzanne Greenwald'] },
  ashley_berdowski: { name: 'Ashley Berdowski', initials: 'AB', rel: '3RD COUSIN', branch: 'weinhaus', gender: 'F', notes: 'Daughter of Andy (Andrew) Berdowski and grandchild of Isaac and Rita Berdowski, named in Isaac\'s January 27, 2009 Montreal Gazette obituary. Aunt Suzanne Greenwald (Dec 2026) identified Andy as the parent.', sources: ['Aunt Suzanne Greenwald'] },

  // Children of Max Kapstein & Rose Kapstein (siblings of Charles Moses Reeves)
  harold_k: { name: 'Harold Kapstein', initials: 'HK', rel: '2ND GREAT AUNT/UNCLE', branch: 'gerstein', gender: 'M' },
  sophie_k: { name: 'Sayde Kapstein', initials: 'SK', rel: '2ND GREAT AUNT', branch: 'gerstein', gender: 'F' },
  florence_r: { name: 'Florence Rappaport', initials: 'FR', rel: '2ND GREAT AUNT/UNCLE', branch: 'gerstein', gender: 'F' },

  // More children of Max Kapstein & Rose Kapstein
  edward_k: { name: 'Edward Kapstein', initials: 'EK', rel: '2ND GREAT AUNT/UNCLE', branch: 'kapstein', gender: 'M', notes: 'Unconfirmed lead: VA or Army records may show WWI Navy service for an Edward Kapstein. Family birth dates are not yet available to confirm the match.' },
  daniel_k: { name: 'Daniel Kapstein', initials: 'DK', rel: '2ND GREAT AUNT/UNCLE', branch: 'kapstein', gender: 'M' },
  evelyn_k: { name: 'Evelyn Kapstein', initials: 'EK', rel: '2ND GREAT AUNT/UNCLE', branch: 'kapstein', gender: 'F' },
  milton_k: { name: 'Milton Kapstein', initials: 'MK', rel: '2ND GREAT AUNT/UNCLE', branch: 'kapstein', gender: 'M' },
  irving_k: { name: 'Irving Kapstein', initials: 'IK', rel: '2ND GREAT AUNT/UNCLE', branch: 'kapstein', gender: 'M' },
  sidney_k: { name: 'Sidney Kapstein', initials: 'SK', rel: '2ND GREAT AUNT/UNCLE', branch: 'kapstein', gender: 'M', notes: 'Unconfirmed lead: VA or Army records may show WWII Army service for a Sidney Kapstein. Family birth dates are not yet available to confirm the match.' },
  dorothy_k: { name: 'Dorothy Kapstein', initials: 'DK', rel: '2ND GREAT AUNT/UNCLE', branch: 'kapstein', gender: 'F' },
  stevens_k: { name: 'Sherwin Kapstein', initials: 'SK', rel: '2ND GREAT AUNT/UNCLE', branch: 'kapstein', gender: 'M', born: 'Jan 5, 1917', died: 'Mar 24, 2009, Providence, Rhode Island', notes: 'Son of Max and Rose Kapstein, youngest of 12 children. Hope High all-state football and track, Rhode Island leading football scorer in 1934, graduated 1935. Brown University BA 1939. U.S. Army after graduation. U.S. Navy from 1942, Lt. JG in World War II. Providence School Committee and Rhode Island House of Representatives. Married Gladys Chernack in 1941. Children Jeremy, Deborah, and Daniel. Funeral at Temple Emanuel, Providence. Confirmed WWII veteran. He enlisted in the U.S. Army in Providence on September 20, 1940, serial 20155302, then entered the U.S. Navy in 1942 and served as a Lt. JG. Inducted into the Rhode Island Heritage Hall of Fame in 2007.', sources: ['U.S. Army enlistment record', 'Rhode Island Jewish Historical Association'], links: [{ label: 'Obituary: Sherwin Kapstein, 2009 (Rhode Island Jewish Historical Association)', url: 'https://rijha.org/wp-content/uploads/Obituaries/K/Kapstein,%20Sherwin.pdf' }] },

  // Siblings of Herschel Hoffman
  unknown_brother1: { name: 'Mr. Hoffman', initials: 'H', rel: 'GREAT UNCLE', branch: 'hoffman', gender: 'M', notes: 'One of Herschel\'s three older brothers. First name unknown.' },
  unknown_brother2: { name: 'Mr. Hoffman', initials: 'H', rel: 'GREAT UNCLE', branch: 'hoffman', gender: 'M', notes: 'One of Herschel\'s three older brothers. First name unknown. Father of the two Holocaust survivors.' },
  unknown_brother3: { name: 'Mr. Hoffman', initials: 'H', rel: 'GREAT UNCLE', branch: 'hoffman', gender: 'M', notes: 'One of Herschel\'s three older brothers. First name unknown. Added from Dr. Murray Hoffman\'s 2004 memoir.' },

  // Siblings of Rose Tolarsky (children of Benjamin & Esther)
  gussie_t: { name: 'Gussie Tokarsky', initials: 'GT', rel: '2ND GREAT AUNT', branch: 'tolarsky', gender: 'F', notes: 'Not named on the MyHeritage family-site list of Benjamin\'s children. Kept from the earlier tree; censuses count more children than the five daughters that list names.' },
  becky_t: { name: 'Rebecca (Becky) Primock', initials: 'RP', rel: '2ND GREAT AUNT', branch: 'tolarsky', gender: 'F', born: 'May 5, 1890, New York, New York', died: 'Dec 3, 1943', notes: 'Born Tokarsky. The March 15, 1922, Denver Jewish News says Mr. and Mrs. Harry Primock of Minneapolis donated to the Jewish War Sufferers, and that Mrs. Primock will be remembered in Denver as the daughter of Mr. and Mrs. Tokarsky. Becky is not on the 1910 Arapahoe Street census line with the younger children. The March 15, 1922 Denver Jewish News names Mrs. Harry Primock of Minneapolis as the daughter of Mr. and Mrs. B. Tokarsky of Denver.', sources: ['MyHeritage family site', 'The Denver Jewish News', '1910 United States Federal Census'] },
  harry_t: { name: 'Harry Tokarsky', initials: 'HT', rel: '2ND GREAT UNCLE', branch: 'tolarsky', gender: 'M', notes: 'PTSD soldier. Not named on the MyHeritage family-site list of Benjamin\'s children. Kept from the earlier tree. Murray Hoffman\'s memoir says Harry joined the U.S. Marines in WWI and was sent to Peking. The Colorado WWI Roster lists Harry Goldie Tokarsky, Private, Marine Corps, Denver County. U.S. Marine Corps Muster Rolls record enlistment on February 13, 1918. From February to September 1918 he was a Private at Marine Barracks, Mare Island Navy Yard, California, in Company B, Company D, and the Supply Detachment. In October and November 1918 he was at Cavite Naval Station, Philippines. From December 1918 through September 1919 he was at the American Legation, Peking, China, and in September 1919 the rolls list him with the 39th Company, Marine Detachment, American Legation. In October and November 1919 he returned via Cavite Naval Station, Philippines. In December 1919 he was with the Mare Island casual detachment. From December 1919 to March 1920 he was with the Mountain Reserve Division at 1026 17th Street, Denver. These official muster rolls confirm Murray Hoffman\'s 2004 memoir account of Harry guarding the American Embassy in Peking. The 1910 census lists Harry, age 11, in the Arapahoe Street household. The 1920 Denver census and the 1923 city directory list Harry at 2523 Curtis Street with Benjamin and Esther.', sources: ['Murray Hoffman memoir, 2004', '1910 United States Federal Census', 'Colorado Soldiers in WWI, 1917-1918', 'U.S. Marine Corps Muster Rolls, 1893-1958'], links: [{ label: 'Colorado WWI Roster, Harry Goldie Tokarsky, Private, Marine Corps, Denver County', url: 'https://www.ancestry.com/search/collections/5442/records/38859' }, { label: 'U.S. Marine Corps Muster Rolls, Harry Tokarsky', url: 'https://www.ancestry.com/search/collections/1089?name=Harry_Tokarsky&count=50&name_x=1_1' }, { label: 'U.S. Marine Corps Muster Roll, Harry Tokarsky enlisted February 13, 1918', url: 'https://www.ancestry.com/search/collections/1089/records/1227582' }] },
  sam_t: { name: 'Sam Tokarsky', initials: 'ST', rel: '2ND GREAT UNCLE', branch: 'tolarsky', gender: 'M', born: 'Aug 1, 1892, New York', notes: 'Unmarried on the earlier tree. The Apr 19, 1940 Intermountain Jewish News names Sam Tokarsky together with Benjamin\'s daughters. The family-site profile itself lists daughters only. The September 9, 1926, Intermountain Jewish News says Mr. Sam Tokarsky of the Manhattan Athletic Club, of Salt Lake City, is visiting in Denver with his parents. The item does not name the parents. Murray Hoffman\'s memoir says Sam served about 2 years in the U.S. Navy in WWI. The Colorado WWI Roster lists Samuel Tokarsky, Seaman 2d Class, U.S. Navy, Denver County. The WWI draft registration card gives birth on August 1, 1892 in New York, and residence at 2523 Curtis St., Denver. Ancestry indexes that card as Samuel to Karsky. The 1942 WWII draft registration card lists him in Denver, with contact Mrs. Shirley Bloom. The 1910 census lists Samuel, age 17, in the Arapahoe Street household. The 1923 Denver directory lists Saml Tokarsky at 2523 Curtis Street.', sources: ['Murray Hoffman memoir, 2004', 'United States Newspapers from OldNews.com', 'Intermountain Jewish News', '1910 United States Federal Census', 'Colorado Soldiers in WWI, 1917-1918', 'U.S. WWI draft registration', 'U.S. WWII draft registration'], links: [{ label: 'Colorado WWI Roster, Samuel Tokarsky, Seaman 2d Class, U.S. Navy, Denver County', url: 'https://www.ancestry.com/search/collections/5442/records/38826' }, { label: 'WWI draft card, Samuel Tokarsky, born August 1, 1892, 2523 Curtis St., Denver', url: 'https://www.ancestry.com/search/collections/6482/records/18755125' }, { label: 'WWII draft card, Samuel Tokarsky, Denver, contact Mrs. Shirley Bloom', url: 'https://www.ancestry.com/search/collections/1002/records/17603841' }] },
  minnie_t: { name: 'Minnie (Tokarsky) Glickman', initials: 'MG', rel: '2ND GREAT AUNT', branch: 'tolarsky', gender: 'F', born: '1897, New York, New York', notes: 'Married Edward Glickman in 1917. The 1910 census lists Minnie, age 13, in Benjamin and Esther Tokarsky\'s household at 2715 Arapahoe St, Denver. The February 15, 1922 Denver Jewish News says Mrs. Edward Glickman of Richmond Hill, Long Island, will be remembered as Miss Minnie Tokarsky of Denver.', sources: ['MyHeritage family site', 'New York City Marriages, 1829-1938', '1910 United States Federal Census'] },
  ed_glickman: { name: 'Edward Glickman', initials: 'EG', rel: 'RELATIVE', branch: 'tolarsky', gender: 'M', born: '1889, New York, New York', notes: 'First Glickman to emigrate. Husband of Minnie Tokarsky; married 1917.', sources: ['MyHeritage family site', 'New York City Marriages, 1829-1938'] },

  // Siblings of Minnie Cahners (children of Samuel & Celia)
  james_c: { name: 'James Cahners', initials: 'JC', rel: '2ND GREAT AUNT/UNCLE', branch: 'cohens', gender: 'M', born: 'Sep 5, 1888', died: 'Mar 13, 1963', links: [{ label: 'Find a Grave: James Albert Cahners', url: 'https://www.findagrave.com/memorial/50206663/james_albert-cahners' }, { label: 'Obituary of son Walter James Cahners, 2016 (Brezniak)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/walter-james-cahners/' }, { label: 'Son Norman Cahners (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Norman_Cahners' }] },
  kitty_c: { name: 'Kitty Cahners', initials: 'KC', rel: 'RELATIVE', branch: 'cohens', gender: 'F', born: 'Jul 5, 1892', died: 'Dec 31, 1964', links: [{ label: 'Find a Grave: Katherine Louise Epstein Cahners', url: 'https://www.findagrave.com/memorial/50205959/katherine_louise-cahners' }, { label: 'Obituary of son Walter James Cahners, 2016 (Brezniak)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/walter-james-cahners/' }] },
  sue_c: { name: 'Rae Cahners', initials: 'RC', rel: '2ND GREAT AUNT', branch: 'cohens', gender: 'F' },
  lee_c: { name: 'Lee Cahners', initials: 'LC', rel: '2ND GREAT UNCLE', branch: 'cohens', gender: 'M' },
  bertha_c: { name: 'Bertha Cahners', initials: 'BC', rel: '2ND GREAT AUNT/UNCLE', branch: 'cohens', gender: 'F' },
  ruth_c: { name: 'Ruth Cahners', initials: 'RC', rel: '2ND GREAT AUNT', branch: 'cohens', gender: 'F' },

  // === GEN 4 - 2nd Great-Grandparents ===
  boruch_gw: { name: 'Boruch Greenwald (Grinwald)', initials: 'BG', rel: '2ND GREAT-GRANDFATHER', branch: 'greenwald', gender: 'M', former: 'Shapiro', died: 'Sep 30, 1936', notes: 'He changed his last name from Shapiro to Greenwald to avoid being drafted into the Czar\'s army. Died Wednesday, September 30, 1936. The Post-Dispatch printed his name as Ben Greenwald. Father of Mrs. Ida Steinberg, Mrs. Bertha Kanter, Bluma, Samuel, Morris, and Frank. Funeral from the residence, 1380 Clara. Family origin Shepetovka, Ukraine (originally Shapira / Shapiro), per Max Greenwald (Dec 2026). Wartime Town History (Community Context): Shepetovka had about 4,844 Jewish residents in 1939. German forces entered on July 5, 1941, carried out the first mass shooting on July 28, 1941 (more than 800 Jews), formed a ghetto by December 1941, and destroyed it in mass shootings on September 6 and 10, 1942. More than 6,000 Jews of Shepetovka were killed during the occupation. The 1936 Missouri death certificate, number 36292, confirms death on September 30, 1936 in St. Louis and burial at Chesed Shel Emeth. It gives birthplace Volhynia, U.S.S.R., parents Meyer Selig Greenwald and Deborah, wife Kala, occupation Flour Miller, Retired, and informant daughter Mrs. Bertha Kanter. It lists age about 68, born about 1868. Find a Grave gives 1863. The tree lists his parents as Meir Zelig Shapiro and Deborah Shapira (listed as "S. Shapira" on the older family chart). The 1930 census lists Ben and Kaller Greenauld, the census spellings of Greenwald and Kala, at 5205 Gilmore Ave, St. Louis, Ward 27, enumeration district 584, sheet 23A. That is the same Gilmore address Frank later gave on his 1928 naturalization petition. Ben is 65, born about 1865 in Russia, immigrated in 1921, still an alien, retired, and marked as unable to read or write. Children in the home are Blume 35, Morris 28, and Frank 24. Daughter Bertha Kenter, 38, a seamstress, and grandson Nathan Kenter, 4, are also in the household. A 1920 census index lead, not a downloaded image, lists Samuel and Bertha Greenwald as roomers at 2945 Dickson St with the Goodman family: Sam 22, born about 1898 in Russia, immigrated 1913, naturalized, egg candler at an egg commission company, and Bertha 24, born about 1896. Those ages fit Frank\'s siblings Sam and Bertha. The SS Lapland manifest is the arrival record. The ship sailed from Antwerp on March 17, 1921, and reached New York on March 28, 1921. Boruch Grinwald, 55, a merchant from Shepetovka, traveled with Bluma, 22, and Froim, 15, later Frank, and with companion Awrum Sztejnberg, 56. The reverse of the page names the destination: son Samuel Greenwald at 2945 Dickson Street, St. Louis. Frank\'s 1928 naturalization petition still says SS Kroonland and March 27, 1921. The manifest itself is the Lapland on March 28. The 1930 and 1931 St. Louis city directories list Ben and Keila, with Frank and Morris, at 5205 Gilmore Avenue. A May 19, 1932 Globe-Democrat advertisement offers a five-room brick bungalow at that same Gilmore address.', sources: ['Missouri death certificate, 1936', 'St. Louis Post-Dispatch', 'Max Greenwald', '1930 United States Federal Census', 'SS Lapland passenger manifest, 1921', 'St. Louis city directories, 1930-1931', 'St. Louis Globe-Democrat'], links: [{ label: '1930 census, 5205 Gilmore Ave, St. Louis', url: 'https://www.ancestry.com/search/collections/6224/records/3903782' }, { label: '1936 Missouri death certificate, Boruch Greenwald', url: 'https://www.sos.mo.gov/images/archives/deathcerts/1936/1936_00037375.PDF' }, { label: 'Death notice, St. Louis Post-Dispatch, Oct 1, 1936', url: 'https://archive.org/details/per_st-louis-post-dispatch_1936-10-01_89_26/page/n33' }] },
  keila_f: { name: 'Keila \'Kala\' Furer', initials: 'KF', rel: '2ND GREAT-GRANDMOTHER', branch: 'greenwald', gender: 'F', died: 'Jan 30, 1933', notes: 'Nickname Kala. The 1933 Missouri death certificate, number 4089, gives death on January 30, 1933. It names her father as Pinchos Furer. Daughter Ida Steinberg\'s 1972 Missouri death certificate, number 72-302371, spells the name Kaila Fuhrer. The certificate lists 13 years in the U.S., which puts Ben and Kala\'s arrival around 1920. The 1930 census lists her as Kaller, age 63, wife of Ben, at 5205 Gilmore Ave, St. Louis. Leah Weinhaus was Frank\'s wife. Ben\'s wife was Kala. The 1930 and 1931 St. Louis city directories list Ben and Keila Greenwald at 5205 Gilmore Avenue. Yad Vashem records the Furer surname in Shepetovka: Moishe Brondman of Shepetovka was married to Dora Furer. The surname is also written Forer.', sources: ['Missouri death certificate, 1933', 'Missouri death certificate, 1972', '1930 United States Federal Census', 'St. Louis city directories, 1930-1931', 'Yad Vashem', 'Ivy Steinberg family chart, 2021'], links: [{ label: '1930 census, 5205 Gilmore Ave, St. Louis', url: 'https://www.ancestry.com/search/collections/6224/records/3903782' }] },
  gedalyah_w: { name: 'Gedalyah Weinhaus', initials: 'GW', rel: '2ND GREAT-GRANDFATHER', branch: 'weinhaus', gender: 'M', born: 'Aug 10, 1869, Rakov (Rukuv), Poland', died: 'Aug 31, 1934, St. Louis, Missouri', notes: 'Cantor, born in the Rakow/Minsk area. Occupation Rabbi. Born August 10, 1869, in Rakov (Rukuv), Poland. The 1934 Missouri death certificate, number 30614, indexed as Gedalia Weinhaus, gives death on August 31, 1934, in St. Louis, of lung cancer. The certificate names his mother Rosa Beldovich, also written Maminta Rondereva. He sailed alone aboard the Aquitania from Southampton to New York, arriving August 18, 1922. Last residence Lida, Poland. His wife Sosia did not sail on that 1922 crossing. BillionGraves lists Gdalia Weinhaus, 1869 to 1934, at Chesed Shel Emeth Cemetery, University City, Missouri, on a shared stone with Sosia Weinhaus. The Hebrew inscription reads גדליהו ב"ר ישראל יהודה / נפטר כ"א אלול תרצ"ד, Gedalyahu, son of Reb Yisrael Yehuda, died 21 Elul 5694, September 1, 1934. The tree keeps the civil death date August 31, 1934. The tree already lists his father as Israel Weinhaus. The 1921 Sejm voter list for Lida records WEJNHAUS Gdala, 52, cantor, and Sosia, 46, at Krzywa 27. The St. Louis Post-Dispatch of September 1, 1934, reports funeral services for Cantor Gedaliah Weinhaus of Shaare Zedek Temple, who died the day before, age 60, a native of Lithuania, brought to St. Louis in 1922 by that congregation.', sources: ['Missouri death certificate, 1934', 'New York passenger lists, 1922', 'FamilySearch', 'BillionGraves', '1921 Lida Sejm voter list', 'St. Louis Post-Dispatch'], links: [{ label: 'Aquitania passenger manifest, August 18, 1922', url: 'https://www.ancestry.com/search/collections/7488/records/4026463856' }, { label: '1934 Missouri death certificate, Gedalia Weinhaus, no. 30614', url: 'https://www.sos.mo.gov/images/archives/deathcerts/1934/1934_00031726.PDF' }, { label: 'Obituary of son David Weinhaus, 2007 (St. Louis Jewish Light)', url: 'https://stljewishlight.org/obituaries/in-memory-of-150/' }, { label: 'Headstone, BillionGraves', url: 'https://billiongraves.com/grave/Gdalia-Weinhaus/785921' }] },
  sonya_k: { name: 'Soszia Kazdan', initials: 'SK', rel: '2ND GREAT-GRANDPARENT', branch: 'weinhaus', gender: 'F', born: '1875, Berezyna', died: 'May 20, 1934, St. Louis, Missouri', notes: 'Wife of Gedalyah Weinhaus and mother of Leah. Born in Berezyna. She did not sail on the 1922 Aquitania with Gedalyah. She followed six years later aboard the Franconia, arriving November 27, 1928, and left a daughter, Bejla Berdowska, in Lida, Poland. Bejla is in the tree as Bela (Weinhaus) Berdowska. The 1930 census lists the household at 4441 Evans Ave, St. Louis, with mother tongue Yiddish. The 1934 Missouri death certificate, number 18601, indexed as Sossia Weinhaus, gives death on May 20, 1934, in St. Louis City, of ovarian cancer. BillionGraves lists Sosia Weinhaus, 1875 to 1934, on the shared stone with Gdalia Weinhaus at Chesed Shel Emeth Cemetery, University City, Missouri. The Hebrew inscription reads סאשע בת ר\' חיים הירשל / נפטרה ג\' סיון תרצ"ד, Soshe, daughter of Reb Chaim Hershel, died 3 Sivan 5694, May 17, 1934. The tree keeps the civil death date May 20, 1934. The tree already lists her father as Chaim Tzvi. David Weinhaus\'s 2007 notice names his parents as Gdalia and Sosia Weinhaus. The 1921 Sejm voter list for Lida records Sosia Weinhaus, 46, with cantor Gdala Weinhaus at Krzywa 27.', sources: ['Missouri death certificate, 1934', 'New York passenger lists, 1928', '1930 United States Federal Census', 'FamilySearch', 'BillionGraves', 'St. Louis Jewish Light', '1921 Lida Sejm voter list'], links: [{ label: 'Franconia passenger manifest, November 27, 1928', url: 'https://www.ancestry.com/search/collections/7488/records/2005556873' }, { label: '1934 Missouri death certificate, Sossia Weinhaus, no. 18601', url: 'https://www.sos.mo.gov/images/archives/deathcerts/1934/1934_00019445.PDF' }, { label: 'Obituary of son David Weinhaus, 2007 (St. Louis Jewish Light)', url: 'https://stljewishlight.org/obituaries/in-memory-of-150/' }, { label: 'Headstone, BillionGraves', url: 'https://billiongraves.com/grave/Gdalia-Weinhaus/785921' }] },
  // Fanny is listed before Sol and Sam so a person with two partners sits between them on the row.
  fanny_sol: { name: 'Fanny (Kraiselman) Gerstein', initials: 'FG', rel: '2ND GREAT-GRANDMOTHER', branch: 'gerstein', gender: 'F', died: 'Jan 21, 1967, St. Louis, Missouri', notes: 'Maiden surname Kraiselman. The February 1, 1967, Jewish Light notice names her Feiga Gerstein Hoffman, age 74, of Delmar Gardens, St. Louis, and prints the death date as January 1. The 1967 Missouri death certificate, number 67-0003754, indexed as Feiga Gerstein Hoffman, gives death on January 21, 1967, in St. Louis City, age 74, spouse Sol, father Abr. Kraiselman. The tree keeps Fanny, the name Max confirmed, and the certificate death date. Her Chesed Shel Emeth headstone, BillionGraves record 604246, reads פייגה בת ר\' אברהם, Feiga, daughter of Reb Avraham. Widow of the late Sol Hoffman. Mother of Sidney Gerstein. In January 1926 she and Sidney were living in Montreal, Canada. They were pre-examined in Montreal on August 28, 1926, on Form 524 head-tax Alien Certificate 542173, and entered the United States at Rouses Point, New York, on August 31, 1926, bound for St. Louis. The manifest remarks read "Son 16 yrs." Sam Gerstein died on April 6, 1927, seven months after they arrived. The 1930 census lists her as Faren, age 38, mother of Sidney, at 5108 Easton Ave, St. Louis. The 1931 St. Louis city directory lists her at 5108 Easton Ave, widow of Sam. She later married Solomon (Sol) Hoffman. The St. Louis Globe-Democrat published their marriage license on March 24, 1937, page 24: Solomon Hoffman, 5718 Waterman, and Mrs. Feiga Gerstein, 1241 North Kingshighway. That notice pins the marriage to March 1937. The January 5, 1958 engagement notice names the late Sam Gerstein, Sidney\'s father. Grandmother of Sally Ann Gerstein and Mrs. Glenda Lee Greenwald. Stepmother of Estelle Fischer, Gloria Bohrer, Harold, Morris, Manuel, and Herman Hoffman.', sources: ['Missouri death certificate, 1967', 'BillionGraves', 'St. Louis Jewish Light', 'FamilySearch', 'U.S. border crossings from Canada', '1930 United States Federal Census', 'St. Louis city directory, 1931', 'St. Louis Globe-Democrat'], links: [{ label: 'Montreal pre-examination and Rouses Point arrival, August 1926', url: 'https://www.ancestry.com/search/collections/2055/records/1202978' }, { label: '1930 census, 5108 Easton Ave, St. Louis', url: 'https://www.ancestry.com/search/collections/6224/records/1353436' }, { label: '1967 Missouri death certificate, Feiga Gerstein Hoffman, no. 67-0003754', url: 'https://www.sos.mo.gov/images/archives/deathcerts/1967/1967_00003754.PDF' }, { label: 'Headstone, BillionGraves', url: 'https://billiongraves.com/grave/Feiga-Hoffman/604246' }, { label: 'Obituary: Feiga Gerstein Hoffman, St. Louis Jewish Light, Feb 1, 1967', url: 'https://www.newspapers.com/image/303757847/' }, { label: 'Marriage licenses, St. Louis Globe-Democrat, Mar 24, 1937', url: 'https://www.newspapers.com/browse/united-states/missouri/st-louis/st-louis-globe-democrat_18366/1937/03/' }] },
  sol: { name: 'Sol Hoffman', initials: 'SH', rel: '2ND GREAT-GRANDFATHER', branch: 'gerstein', gender: 'M', born: 'Aug 15, 1886, Russia', died: 'Jan 22, 1965, St. Louis, Missouri', notes: 'Solomon (Sol) Hoffman, stepfather of Sidney. Born August 15, 1886, in Russia. Poultry man. Died January 22, 1965. Parents Harry and Goldie Hoffman. The St. Louis Globe-Democrat published a marriage license on March 24, 1937, page 24, for Solomon Hoffman, 5718 Waterman, and Mrs. Feiga Gerstein, 1241 North Kingshighway. That notice pins their marriage to March 1937. The 1940 and 1950 censuses list the household at 5585 Waterman Ave, St. Louis. The January 5, 1958 engagement notice names Mrs. Sol Hoffman among Glenda Lee Gerstein\'s grandparents. The February 1, 1967, Jewish Light notice calls Feiga Gerstein Hoffman his widow. Sol Hoffman of St. Louis has no known relation to Grandpa Murray Hoffman\'s Denver and Volhynia Gochroch-Hoffman line.', sources: ['1940 United States Federal Census', '1950 United States Federal Census', 'St. Louis Post-Dispatch', 'St. Louis Jewish Light', 'St. Louis Globe-Democrat'], links: [{ label: 'Marriage licenses, St. Louis Globe-Democrat, Mar 24, 1937', url: 'https://www.newspapers.com/browse/united-states/missouri/st-louis/st-louis-globe-democrat_18366/1937/03/' }] },
  sam_gerstein: { name: 'Sam Gerstein', initials: 'SG', rel: '2ND GREAT-GRANDFATHER', branch: 'gerstein', gender: 'M', born: 'Oct 10, 1884, Kornitza, Volhynia (Wolin)', died: 'Apr 6, 1927, St. Louis, Missouri', former: 'Schmuel Gerstein', notes: 'Father of Sidney Gerstein. Born October 10, 1884, in Kornitza, Volhynia (Wolin). Last foreign residence Sudylkiv (Sedilkov), Ukraine. He sailed from Yokohama, Japan, to Seattle, Washington, in February and March 1917 aboard the Japanese NYK steamer Awa Maru. Egg candler at S.P. Kahan, 1690-1698 N. Biddle St., on the September 12, 1918 WWI draft card and on the 1921 Declaration of Intention, number 25219. He later ran a delicatessen at 1405A Burd Ave. The 1921 St. Louis declaration of intention is indexed as Schmuel (Sam) Gerstein. On January 20, 1926, he petitioned to change his name from Schmuel Gerstein to Sam Gerstein; the petition is number 13917. In January 1926 his wife Feiga and son Schaika were living in Montreal, Canada. They entered the United States at Rouses Point, New York, on August 31, 1926. On December 1, 1926, he paid $2,000 to buy a new shoe store at 1110 Franklin Ave, St. Louis. On December 2, 1926, he left home at 1405A Burd Ave saying he was going to open the new shoe store, and he did not arrive. The St. Louis Star and Times reported the disappearance on December 30, 1926, page 1. The 1927 Missouri death certificate, number 12904, indexed as Sam Gerstein, gives death on April 6, 1927, lists him as a delicatessen dealer living at 1405a Burd Ave, St. Louis, and marks him Married, husband of Feiga Gerstein, father Abraham Gerstein, informant Leon Gellman. The handwritten marital status is Married. Cause of death is accidental drowning in the Mississippi River, after an inquest. The body was recovered from the Mississippi River at the foot of Mary St., Carondelet Township, St. Louis County, on April 6-7, 1927. His widow Feiga identified him on April 8, 1927, at Coroner Bopp\'s office, as reported in the St. Louis Globe-Democrat on April 9, 1927, page 17. That death came seven months after Feiga and Sidney arrived from Montreal. The January 5, 1958 Post-Dispatch engagement notice of Glenda Lee Gerstein and Gerald Greenwald names him as the late Sam Gerstein. BillionGraves lists Sam Gerstein, 1884 to 1927, at Chesed Shel Emeth Cemetery, University City, Missouri. The Hebrew inscription reads שמואל ב"ר אברהם גערשטיין / נפטר ה\' ניסן תרפ"ז, Shmuel, son of Reb Avraham Gerstein, died 5 Nisan 5687, April 7, 1927. Find a Grave lists Samuel Gerstein, 1884 to April 6, 1927. The tree keeps April 6, 1927, the death-certificate date. A separate page, The Mystery of Sam Gerstein, collects these newspaper and certificate details.', sources: ['Missouri death certificate, 1927', 'U.S. WWI draft registration', 'FamilySearch', 'St. Louis County Library naturalization index', 'St. Louis Post-Dispatch', 'St. Louis Star and Times', 'St. Louis Globe-Democrat', 'BillionGraves', 'Find a Grave'], links: [{ label: 'WWI draft card, September 12, 1918', url: 'https://www.ancestry.com/search/collections/6482/records/31247516' }, { label: 'Missouri death certificate, Sam Gerstein, no. 12904', url: 'https://www.ancestry.com/search/collections/60382/records/617428' }, { label: '1927 Missouri death certificate, Sam Gerstein, no. 12904', url: 'https://www.sos.mo.gov/images/archives/deathcerts/1927/1927_00013388.PDF' }, { label: 'St. Louis naturalization index, Schmuel (Sam) Gerstein, declaration 25219', url: 'https://www.slcl.org/sites/default/files/2023-06/St.%20Louis%20naturalization%20records%201906-1928%20surnames%20E-K.pdf' }, { label: 'Disappearance report, St. Louis Star and Times, Dec 30, 1926', url: 'https://www.newspapers.com/browse/united-states/missouri/st-louis/the-st-louis-star-and-times_4582/1926/12/' }, { label: 'Identification report, St. Louis Globe-Democrat, Apr 9, 1927', url: 'https://www.newspapers.com/browse/united-states/missouri/st-louis/st-louis-globe-democrat_18366/1927/04/' }, { label: 'The Mystery of Sam Gerstein', url: 'sam-gerstein/' }, { label: 'Engagement notice, St. Louis Post-Dispatch, Jan 5, 1958', url: 'https://www.newspapers.com/image/140165582/' }, { label: 'Headstone, BillionGraves', url: 'https://billiongraves.com/grave/Sam-Gerstein/768795' }] },
  joseph_e: { name: 'Joseph Eisenberg', initials: 'JE', rel: '2ND GREAT-GRANDFATHER', branch: 'eisenberg', gender: 'M', born: 'May 15, 1886, Zhytomyr (Jitomir), Ukraine', died: 'Oct 5, 1948, St. Louis, Missouri', former: 'Aizenberg', notes: 'Full birth and immigration name Joizip Gersh-Leibovitch Aizenberg. Born May 15, 1886, in Zhytomyr (Jitomir), Ukraine. Married Feiga (Fannie Slivko) on September 26, 1909, in Kakhovka (Kachowka), Ukraine. Their children Adam, born July 20, 1910, and Sarah, born January 10, 1912, were born in Rivne (Rowno), Ukraine. Sarah\'s later records also print January 23, 1912. He lived in Winnipeg, Canada, and held Canadian nationality. The 1940 census lists the household at 926 Hamilton Ave, St. Louis: Joseph, age 54, owner-manager, and confirms that he lived in Winnipeg, Manitoba, in 1935. WWII Alien Registration number A4477660. He and Feiga entered the United States at Noyes, Minnesota, on April 19, 1939, by the Canadian Pacific Railway. The 1942 declaration of intention is number 51823. Named as the late Joseph Eisenberg in Sarah Gerstein\'s November 4, 1958, death notice. Fannie Eisenberg\'s January 1969 notice calls her his widow. The 1948 Missouri death certificate, number 34097, indexed as Joseph Eisenberg, gives death on October 5, 1948, in St. Louis City. BillionGraves lists Joseph Eisenberg, 1886 to 1948, at Chesed Shel Emeth Cemetery, University City, Missouri, on a shared stone with Fannie Eisenberg. Find a Grave lists the same burial in Block 57. The Hebrew inscription reads יוסף יוזפא ב"ר צבי אריה, Yosef Yozpa, son of Reb Tzvi Aryeh. The 1926 prairie census and the 1931 Canada census both place Joseph and Fanny Eisenberg in Winnipeg. In 1931 the household is at 568 Aberdeen Street, with children Adam and Sarah. The St. Louis Post-Dispatch of October 8, 1948, lists Joseph Eisenberg, 62, of University City, in the burial-permit column. The tree keeps October 5, 1948, the Missouri certificate date.', sources: ['Missouri death certificate, 1948', '1940 United States Federal Census', 'WWII alien registration', 'FamilySearch', 'St. Louis Post-Dispatch', 'BillionGraves', 'Find a Grave', '1926 Census of the Prairie Provinces', '1931 Census of Canada'], links: [{ label: '1940 census, 926 Hamilton Ave, St. Louis', url: 'https://www.ancestry.com/search/collections/2442/records/87261964' }, { label: '1948 Missouri death certificate, Joseph Eisenberg, no. 34097', url: 'https://www.sos.mo.gov/images/archives/deathcerts/1948/1948_00034099.PDF' }, { label: 'Death notice of daughter Sarah (Eisenberg) Gerstein, St. Louis Post-Dispatch, Nov 4, 1958', url: 'https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-11-04_80_304/page/n17' }, { label: 'Death notice of daughter Sarah (Eisenberg) Gerstein, St. Louis Post-Dispatch, Nov 4, 1958 (Newspapers.com)', url: 'https://www.newspapers.com/image/139877346/' }, { label: 'Headstone, BillionGraves', url: 'https://billiongraves.com/grave/Joseph-Eisenberg/682217' }] },
  fanny_e: { name: 'Fanny (Slivko) Eisenberg', initials: 'FE', rel: '2ND GREAT-GRANDMOTHER', branch: 'eisenberg', gender: 'F', born: 'Mar 20, 1883, Lipkach, Russia', died: 'Jan 19, 1969, St. Louis, Missouri', notes: 'Maiden surname Slivko. Born March 20, 1883, in Lipkach, Russia. Married Joseph Eisenberg on September 26, 1909, in Kakhovka (Kachowka), Ukraine. Lived in Winnipeg, Manitoba, in 1935, and in 1940 at 926 Hamilton Ave, St. Louis, before and after entering the United States with Joseph at Noyes, Minnesota, on April 19, 1939, by the Canadian Pacific Railway. Named without late in Sarah Gerstein\'s November 4, 1958, death notice, so living on November 3, 1958. The notice spells her Fannie. The 1969 Missouri death certificate, number 69-005064, indexed as Fannie Eisenberg, gives death on January 19, 1969, father Nisel Slivko, mother Ada. Buried at Chesed Shel Emeth Cemetery on January 20, 1969. The 1969 notice names daughter Sally/Sarah (Sidney) Gerstein and son Steven (Helen) Eisenberg of Kansas City. Sarah\'s 1958 notice also names brother Adam Eisenberg. BillionGraves lists Fannie Eisenberg, 1884 to 1969, on the shared stone with Joseph Eisenberg. Find a Grave lists the same burial in Block 57. The Hebrew inscription reads פייגה בת ר\' ניסן, Feiga, daughter of Reb Nissan. The tree keeps the certificate birth date, March 20, 1883. The 1926 and 1931 Winnipeg censuses list Fanny with Joseph. Her Missouri death record is January 19, 1969. The certificate names father Nisel Slivko and mother Ada. The certificate image is kept out of the public tree.', sources: ['Missouri death certificate, 1969', 'FamilySearch', 'St. Louis Post-Dispatch', 'BillionGraves', 'Find a Grave', '1926 Census of the Prairie Provinces', '1931 Census of Canada'], links: [{ label: 'Death notice of daughter Sarah (Eisenberg) Gerstein, St. Louis Post-Dispatch, Nov 4, 1958', url: 'https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-11-04_80_304/page/n17' }, { label: 'Death notice, St. Louis Post-Dispatch, Jan 20, 1969', url: 'https://www.newspapers.com/image/140143166/' }, { label: 'Headstone, BillionGraves', url: 'https://billiongraves.com/grave/Fannie-Eisenberg/682216' }] },
  max_kapstein: { name: 'Max Kapstein', initials: 'MK', rel: '2ND GREAT-GRANDFATHER', branch: 'eisenberg', gender: 'M', born: 'Mar 21, 1868, Berdichev, Kiev', died: 'Apr 11, 1944, Providence, Rhode Island', notes: 'Born March 21, 1868, in Berdichev, Kiev. Arrived in New York on December 10, 1885. Naturalized in Fall River, Massachusetts, on April 13, 1897. Died April 11, 1944, in Providence, Rhode Island. Parents Joseph Mortlie Kapstein and Sarah Shainkin. Wife Rose Manes. Father of Charles Kaprel Kapstein, later Charles Reeves, and of eleven other children. JewishGen revision lists for Berdichev include Kopshteyn households in 1897: Khaim Mordko, son of Shmul Ios, and Itsko, son of Shmul, with sons Shmul Zus and Yankel Shimon. The same search also shows Menis and Manis households from 1848 to 1912, the surname of Max\'s wife Rose.', sources: ['Fall River naturalization, 1897', 'Rhode Island death records, 1944', 'JewishGen'], links: [{ label: 'Fall River naturalization, April 13, 1897', url: 'https://www.ancestry.com/search/collections/2361/records/902202' }, { label: 'Rhode Island death record, April 11, 1944', url: 'https://www.ancestry.com/search/collections/62906/records/775827' }] },
  benjamin_t: { name: 'Benjamin Tokarsky', initials: 'BT', rel: '2ND GREAT-GRANDFATHER', branch: 'tolarsky', gender: 'M', born: 'Circa 1865, Łomża, Poland', died: 'Apr 16, 1927, Denver, Colorado', notes: 'Born Tokarski. Birthplace and hometown: Łomża, Poland. Son of Bendet Baruch Tokarski and Raszka Zdanowicz. Married Esther Silverman in Vilnius, Lithuania. Arrived in New York by 1889, matching daughter Jennie\'s 1889 New York birth. The March 7, 1923, Denver Jewish News says Mr. and Mrs. B. Tokarsky and the Ladies Auxiliary of Beth Joseph gave two Torah scrolls to the Beth Joseph Synagogue at 24th and Curtis, with a ceremony on Sunday, March 11. Wartime Town History (Community Context): The Łomża Ghetto was established August 12, 1941 (10,000 to 18,000 Jews) and liquidated November 1, 1942, with residents deported to Auschwitz-Birkenau. In Vilnius, where Benjamin and Esther married, roughly 70,000 Jews were murdered at Ponary between 1941 and 1944. The 1910 census lists Benjamin, age 45, born 1865 in Russia, a tailor, immigrated 1888, naturalized, head of the household at 2715 Arapahoe St, Denver Ward 5, with Esther 45 and children Jennie 22, Samuel 17, Rose 15, Minnie 13, Harry 11, and Sarah 8. Some lines are indexed To Karsky. The Sunshine/Ginsberg Ancestry family tree is a member-tree lead rather than a primary document. It lists Benjamin Tokarsky, 1865 to 1927, died April 16, 1927. The 1900 census lists Benjamin Takarsky, a tailor, and Esther at 25 Pitt Street, Manhattan, with children Jennie, Rebecca, Samuel, Rose, Minnie, and Harry. Rose is born in New York. The 1920 Denver census lists Benjamin, indexed Lokarsky, a second-hand clothing dealer, at 2523 Curtis Street. Denver directories keep that Curtis Street house through 1927, with the second-hand goods shop at 1958 Larimer Street. The Mount Nebo stone reads Benjamin, son of Baruch Bendit (Dov), died April 16, 1927, 15 Nisan 5687, age 62, plot 26-3-10. JewishGen\'s Lomza Yizkor master name index, page 352, says Tokarski, see Toker.', sources: ['MyHeritage family site', 'The Denver Jewish News', '1910 United States Federal Census', 'Ancestry family tree lead, Sunshine/Ginsberg', '1900 United States Federal Census', '1920 United States Federal Census', 'BillionGraves', 'JewishGen', 'Denver city directories'], links: [{ label: '1910 census, 2715 Arapahoe St, Denver', url: 'https://www.ancestry.com/search/collections/7884/records/2000051' }, { label: 'Headstone, BillionGraves', url: 'https://billiongraves.com/headstone/Benjamin-Tokarsky/178691650' }] },
  esther_s: { name: 'Esther (Silverman) Tokarsky', initials: 'ES', rel: '2ND GREAT-GRANDMOTHER', branch: 'tolarsky', gender: 'F', born: 'Circa 1866', died: 'Apr 13, 1940, Denver, Colorado', notes: 'Maiden name Silverman. The earlier tree called her Esther Steinman. Married Benjamin Tokarsky in Vilnius, Lithuania. Arrived in New York by 1889, matching daughter Jennie\'s 1889 New York birth. Wartime Town History (Community Context): The Łomża Ghetto, Benjamin\'s hometown, was established August 12, 1941 (10,000 to 18,000 Jews) and liquidated November 1, 1942, with residents deported to Auschwitz-Birkenau. In Vilnius, where Benjamin and Esther married, roughly 70,000 Jews were murdered at Ponary between 1941 and 1944. The 1910 census lists Esther, age 45, with Benjamin at 2715 Arapahoe St, Denver. The 1930 census lists her as widowed, age 63, born about 1867 in Poland, immigrated 1890, married at 20, at 2514 Champa St, Denver. In the same dwelling the census lists Lucile L Bates, 27, with son Earl, 8. Lucile is probably a daughter, and she is named here only. The Sunshine/Ginsberg Ancestry family tree, owned by Elizabeth Sunshine, is a member-tree lead rather than a primary document. That tree lists Rose\'s mother as Esther Silverman, 1865 to 1940, died April 13, 1940. The tree already keeps the maiden name Silverman. The 1900 census lists Esther with Benjamin at 25 Pitt Street, Manhattan. The 1920 census lists the household at 2523 Curtis Street, Denver. After Benjamin\'s death the directories show Esther, widow, still at 2523 Curtis in 1929, then at 2514 Champa Street, Avery Apartments, from 1930 to 1937. The Rocky Mountain News of April 16, 1940, prints Mrs. Esther Tokarsky, 74, of 2345 Champa Street. The Intermountain Jewish News of April 19, 1940, says she died Saturday at 74, born in Russia and Poland, nearly forty years in Denver, buried at Mount Nebo. The notice names six children, fourteen grandchildren, and brothers Meyer Silverman of New York and Jacob Silverman of Denver. The Mount Nebo stone reads Esther, daughter of Rabbi Shmuel, died April 13, 1940, 4 Nisan 5700, age 74, plot 26-3-09.', sources: ['MyHeritage family site', 'Geni World Family Tree', '1910 United States Federal Census', '1930 United States Federal Census', 'Ancestry family tree lead, Sunshine/Ginsberg', '1900 United States Federal Census', '1920 United States Federal Census', 'Intermountain Jewish News', 'Rocky Mountain News', 'BillionGraves', 'Denver city directories'], links: [{ label: '1910 census, 2715 Arapahoe St, Denver', url: 'https://www.ancestry.com/search/collections/7884/records/2000051' }, { label: '1930 census, 2514 Champa St, Denver', url: 'https://www.ancestry.com/search/collections/6224/records/101508439' }, { label: 'Rocky Mountain News death notice, April 16, 1940', url: 'https://www.coloradohistoricnewspapers.org/?a=d&d=RMD19400416-01.2.207' }, { label: 'Headstone, BillionGraves', url: 'https://billiongraves.com/headstone/Esther-Tokarsky/178691008' }] },
  rose_kapstein: { name: 'Rose (Manes) Kapstein', initials: 'RK', rel: '2ND GREAT-GRANDMOTHER', branch: 'kapstein', gender: 'F', notes: 'Maiden name Manes. Wife of Max Kapstein and mother of Charles Reeves and his Kapstein siblings. Grandma Eleanor Hoffman says Charles later took Manes as his middle name, a name shared with these Manes relatives, when the family surname became Reeves.', sources: ['Fall River naturalization, 1897', 'Eleanor (Honey) Hoffman, oral history, Dec 26, 2026'] },
  samuel_c: { name: 'Samuel Cahners', initials: 'SC', rel: '2ND GREAT-GRANDFATHER', branch: 'cohens', gender: 'M', notes: 'The 1900 Stoughton, Massachusetts census lists him as Samuel Connor, age 42, born in Russia, 2 years in the United States, with wife Celia and children James, Rachel, Lucy, and Minnie. The 1974 obituary of daughter Minna names the parents Samuel and Cecelia Connors. The 1921 Boston marriage of Minna uses Connors. The tree keeps Cahners, the spelling Max confirmed. The Stoughton, Massachusetts death register records Samuel Connor, a merchant born in Russia, died February 24, 1910, age 50. Burial was the next day, February 25, 1910, at Adath Israel, Mount Beth Israel, in Roxbury. The 1921 Boston marriage of daughter Minna names him Samuel Connors.', sources: ['1900 United States Federal Census', 'Massachusetts marriage index, 1921', 'Stoughton death register, 1910'], died: 'Feb 24, 1910, Stoughton, Massachusetts' },
  celia_c: { name: 'Celia Cahners', initials: 'CC', rel: '2ND GREAT-GRANDMOTHER', branch: 'cohens', gender: 'F', notes: 'The 1900 Stoughton, Massachusetts census lists her as Celia, age 29, born in Russia, 2 years in the United States, wife of Samuel Connor. The 1974 obituary of daughter Minna names the mother Cecelia Connors. The tree keeps Celia and Cahners, the spellings Max confirmed. The 1920 Stoughton census lists Celia Connors, 49, a widow born in Russia who immigrated in 1889, head of the household at 546 Pearl Street, with daughter Minnie, 21. The 1921 Boston marriage license of Minna gives the mother\'s maiden name as Kopit.', sources: ['1900 United States Federal Census', '1920 United States Federal Census', 'Boston marriage register, 1921'] },
  cahners_u1: { name: '(first name unknown) Cahners', initials: 'C', rel: '2ND GREAT AUNT/UNCLE', branch: 'cohens', notes: 'Child of Samuel and Celia. First name and gender unknown. Not Norman Lee Cahners. Norman is James and Kitty\'s son.' },
  cahners_u2: { name: '(first name unknown) Cahners', initials: 'C', rel: '1ST COUSIN TWICE REMOVED', branch: 'cohens', notes: 'Grandchild of Samuel and Celia. First name and gender unknown. Parent of Ruth Lauritzen. Not Norman Lee Cahners.' },

  // Bloom/Toursley
  will_bloom: { name: 'William (Will) Bloom', initials: 'WB', rel: 'RELATIVE', branch: 'bloom', gender: 'M', notes: 'Denver Jewish News, May 4, 1921: Benjamin and Mrs. Tokarsky announce the engagement of their daughter Shirley to William Bloom. A 1960 obituary calls him the husband of Shirley Bloom.', sources: ['United States, Marriages from Newspapers on OldNews.com', 'United States Obituary Index from OldNews.com'] },
  shirley_t: { name: 'Shirley (Sarah) Irene Bloom', initials: 'SB', rel: '2ND GREAT AUNT', branch: 'tolarsky', gender: 'F', born: 'Sep 6, 1901, Denver, Colorado', died: 'Jan 5, 1986, Denver, Colorado', notes: 'Born Tokarsky. The earlier tree called her Shirley Toursley. The June 22, 1921, Denver Jewish News says the Misses Tokarsky attended the wedding of Anna Finesilver, and that William Bloom was best man. The item does not give the sisters\' first names. The 1910 census lists Sarah, age 8, in the Arapahoe Street household. Shirley was born September 6, 1901, so she is that Sarah. Denver Jewish News items from 1919 and 1920 show Shirley as hostess and later secretary of the O.B.H. girls. On May 4, 1921 her parents announced the engagement to William Bloom, and on February 15, 1922 they announced the marriage.', sources: ['MyHeritage family site', 'The Denver Jewish News', '1910 United States Federal Census'] },

  // === GEN 5 - 3rd Great-Grandparents ===
  max_shamep: { name: 'Meir Zelig Shapiro', initials: 'MS', rel: '3RD GREAT-GRANDPARENT', branch: 'greenwald', gender: 'M', notes: 'Father of Boruch Greenwald (Grinwald). Family oral history, per Uncle Baruch Greenwald: Meir Zelig Shapiro changed the surname from Shapiro/Shapira to Greenwald to avoid drafting into the Czar\'s army. This likely refers to Czar Nicholas I\'s Cantonist draft (1827 to 1856), when Jewish boys in the Pale of Settlement were conscripted as young as 12 to 18 for 25-year terms. Quotas spiked during the Crimean War (1853 to 1856). That timing aligns with an estimated 1830s or early 1840s birth, based on his son Boruch\'s 1863 to 1868 birth window. Family origin Shepetovka, Ukraine (originally Shapira / Shapiro), per Max Greenwald (Dec 2026). Wartime Town History (Community Context): Shepetovka had about 4,844 Jewish residents in 1939. German forces entered on July 5, 1941, carried out the first mass shooting on July 28, 1941 (more than 800 Jews), formed a ghetto by December 1941, and destroyed it in mass shootings on September 6 and 10, 1942. More than 6,000 Jews of Shepetovka were killed during the occupation.', sources: ['Max Greenwald', 'Uncle Baruch Greenwald'] },
  s_shapira: { name: 'Deborah Shapira', initials: 'DS', rel: '3RD GREAT-GRANDPARENT', branch: 'greenwald', gender: 'F', notes: 'Mother of Boruch Greenwald (Grinwald). Boruch Greenwald\'s 1936 Missouri death certificate, number 36292, lists his mother\'s first name as Deborah. Maiden name unknown. The informant was his daughter Mrs. Bertha Kanter. The older family chart listed her as "S. Shapira". The surname Shapira/Shapiro is from family oral history. Family origin Shepetovka, Ukraine (originally Shapira / Shapiro), per Max Greenwald (Dec 2026). Wartime Town History (Community Context): Shepetovka had about 4,844 Jewish residents in 1939. German forces entered on July 5, 1941, carried out the first mass shooting on July 28, 1941 (more than 800 Jews), formed a ghetto by December 1941, and destroyed it in mass shootings on September 6 and 10, 1942. More than 6,000 Jews of Shepetovka were killed during the occupation.', sources: ['Missouri death certificate, 1936', 'Max Greenwald'], links: [{ label: '1936 Missouri death certificate, Boruch Greenwald', url: 'https://www.sos.mo.gov/images/archives/deathcerts/1936/1936_00037375.PDF' }] },
  pinchas_f: { name: 'Pinckos Furer', initials: 'PF', rel: '3RD GREAT-GRANDPARENT', branch: 'greenwald', gender: 'M' },
  chaim_tish: { name: 'Chaim Tzvi', initials: 'CT', rel: '3RD GREAT-GRANDFATHER', branch: 'greenwald', gender: 'M', notes: 'Father of Soszia Kazdan. Her headstone at Chesed Shel Emeth Cemetery, University City, Missouri, names her father as Reb Chaim Hershel. The tree keeps Chaim Tzvi, the name Max confirmed. Tzvi and Hershel are the Hebrew and Yiddish forms of the same given name.', sources: ['BillionGraves'], links: [{ label: 'Headstone of daughter Sosia Weinhaus, BillionGraves', url: 'https://billiongraves.com/grave/Gdalia-Weinhaus/785921' }] },
  chaim_furer: { name: 'Chaim Furer', initials: 'CF', rel: '3RD GREAT AUNT/UNCLE', branch: 'greenwald', gender: 'M' },
  israel_w: { name: 'Israel Weinhaus', initials: 'IW', rel: '3RD GREAT-GRANDFATHER', branch: 'weinhaus', gender: 'M', notes: 'Father of Gedalyah Weinhaus. Gedalyah\'s headstone at Chesed Shel Emeth Cemetery, University City, Missouri, names him as Reb Yisrael Yehuda. The tree keeps Israel Weinhaus.', sources: ['BillionGraves'], links: [{ label: 'Headstone of son Gedalyah Weinhaus, BillionGraves', url: 'https://billiongraves.com/grave/Gdalia-Weinhaus/785921' }] },
  mamceia_r: { name: 'Maminta Rondereva', initials: 'MR', rel: '3RD GREAT-GRANDMOTHER', branch: 'weinhaus', gender: 'F', notes: 'Mother of Gedalyah with Israel Weinhaus. Gedalyah\'s 1934 Missouri death certificate, number 30614, names his mother Rosa Beldovich. The tree keeps Maminta Rondereva, the name Max confirmed. Soszia Kazdan stays Gedalyah\'s wife, matching the Weinhaus obituary.', sources: ['Missouri death certificate, 1934'] },
  joseph_mortlie: { name: 'Joseph Mortlie Kapstein', initials: 'JK', rel: '3RD GREAT-GRANDFATHER', branch: 'kapstein', gender: 'M', notes: 'Father of Max Kapstein. Max\'s Fall River naturalization and related vital records name Joseph Mortlie Kapstein. The earlier 23andMe reading listed Abraham Kapstein as Max\'s father.', sources: ['Fall River naturalization, 1897'] },
  sarah_shainkin: { name: 'Sarah Shainkin', initials: 'SS', rel: '3RD GREAT-GRANDMOTHER', branch: 'kapstein', gender: 'F', notes: 'Mother of Max Kapstein. Max\'s Fall River naturalization and related vital records name Sarah Shainkin. The earlier 23andMe reading listed Dora Lieberman as Max\'s mother.', sources: ['Fall River naturalization, 1897'] },
  tzvi_aryeh_e: { name: 'Tzvi Aryeh Eisenberg', initials: 'TAE', rel: '3RD GREAT-GRANDFATHER', branch: 'eisenberg', gender: 'M', notes: 'Father of Joseph Eisenberg. Joseph\'s headstone at Chesed Shel Emeth Cemetery, University City, Missouri, names him Yosef Yozpa, son of Reb Tzvi Aryeh.', sources: ['BillionGraves'], links: [{ label: 'Headstone of son Joseph Eisenberg, BillionGraves', url: 'https://billiongraves.com/grave/Joseph-Eisenberg/682217' }] },
  nissan_e: { name: 'Nisel (Nissan) Slivko', initials: 'NS', rel: '3RD GREAT-GRANDFATHER', branch: 'eisenberg', gender: 'M', notes: 'Father of Fanny Eisenberg. Her 1969 Missouri death certificate, number 69-005064, names her father Nisel Slivko and her mother Ada. Her headstone at Chesed Shel Emeth Cemetery, University City, Missouri, names her Feiga, daughter of Reb Nissan. Nissan is the Hebrew form of Nisel. The tree keeps both forms.', sources: ['Missouri death certificate, 1969', 'BillionGraves'], links: [{ label: '1969 Missouri death certificate, Fannie Eisenberg, no. 69-005064', url: 'https://www.sos.mo.gov/images/archives/deathcerts/1969/1969_00005064.PDF' }, { label: 'Headstone of daughter Fannie Eisenberg, BillionGraves', url: 'https://billiongraves.com/grave/Fannie-Eisenberg/682216' }] },
  avraham_gerstein: { name: 'Avraham Gerstein', initials: 'AG', rel: '3RD GREAT-GRANDFATHER', branch: 'gerstein', gender: 'M', notes: 'Father of Sam Gerstein. Sam\'s headstone at Chesed Shel Emeth Cemetery, University City, Missouri, names him Shmuel, son of Reb Avraham Gerstein. Sam\'s 1927 Missouri death certificate, number 12904, names the father Abraham Gerstein.', sources: ['BillionGraves', 'Missouri death certificate, 1927'], links: [{ label: 'Headstone of son Sam Gerstein, BillionGraves', url: 'https://billiongraves.com/grave/Sam-Gerstein/768795' }, { label: 'Missouri death certificate of son Sam Gerstein, no. 12904', url: 'https://www.ancestry.com/search/collections/60382/records/617428' }] },
  natan_shraga: { name: 'Natan Shraga', initials: 'NS', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Father of Hyman Kantor. Hyman\'s headstone at Chesed Shel Emeth Cemetery, University City, Missouri, names him Chaim Nachum, son of Reb Natan Shraga.', sources: ['BillionGraves'], links: [{ label: 'Headstone of son Hyman Kanter, BillionGraves', url: 'https://billiongraves.com/grave/Bertha-Kantr/692515' }] },

  // === Charles & Minnie's children (Great Aunts/Uncles - Reeves line) ===
  norma_r: { name: 'Norma Reeves', initials: 'NR', rel: 'GREAT AUNT', branch: 'reeves', gender: 'F', born: '1923, Providence, Rhode Island', died: 'Nov 24, 2020', notes: 'Second oldest of 11 children of Minna and Charles Reeves. BA from Rhode Island School of Design and a master\'s from Mitchell College. Married David Rachlin in 1950. The December 6, 2020 Westerly Sun obituary names twins Michael Rachlin (Jenny) and Susan Chapman (John), four grandchildren, and six great-granddaughters. The grandchildren and great-granddaughters are unnamed, so they are not separate people here. Source: https://www.legacy.com/us/obituaries/thewesterlysun/name/norma-rachlin-obituary?id=8285675', sources: ['The Westerly Sun'], links: [{ label: 'Obituary: Norma Reeves Rachlin, 2020 (The Westerly Sun / Legacy)', url: 'https://www.legacy.com/us/obituaries/thewesterlysun/name/norma-rachlin-obituary?id=8285675' }] },
  william_r: { name: 'William (Billy) Reeves', initials: 'WR', rel: 'GREAT UNCLE', branch: 'reeves', gender: 'M', died: 'Feb 13, 1998, Providence, Rhode Island', notes: 'Age 73. Lived at 236 Freeman Parkway, Providence. Retired internist and geriatrician, retired 1994. Harvard University graduate in 1946 and New York Medical College graduate in 1959. Summer home in Edgartown. Member of Temple Emanu-El. Husband of Joan (Ress) Reeves. Buried at Lincoln Park Cemetery, Post Road, Warwick. Funeral at Temple Emanu-El, Providence. The 1998 Rhode Island Jewish Historical Association notice names daughters Ellen Gordon Reeves of New York City, Caroline Beth Reeves of Boston, and Pamela Ress Reeves of Washington, DC. It also names sons-in-law James M. Lee of Boston and Jeffrey Goldberg of Washington, DC, and granddaughter Talia Ress Goldberg. The notice does not say which daughter is married to which son-in-law, or which daughter is Talia\'s parent, so those people are not separate nodes here. Source: https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf', sources: ['Rhode Island Jewish Historical Association', 'Providence Journal'], links: [{ label: 'Obituary: Dr. William E. Reeves, 1998 (Rhode Island Jewish Historical Association)', url: 'https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf' }] },
  ann_r: { name: 'Joan Reeves', initials: 'JR', rel: 'RELATIVE', branch: 'reeves', gender: 'F' },
  doris_r: { name: 'Dorris Reeves', initials: 'DR', rel: 'GREAT AUNT', branch: 'reeves', gender: 'F', born: '1926', died: 'Dec 22, 2016', notes: 'Married Edward Berger for 64 years. Children Marci Berger Nemhauser, Stephen James Berger, and Barbara Berger Jackson. Grandchildren Jennifer Nemhauser, Brian Nemhauser, Seth Berger, Jenessa Berger, and Catherine Dale. Edward Berger\'s June 2016 notice names the same granddaughter as Catherine Jackson. Great-grandchildren Isaac, Nathaniel, Russell, and Cora are named in both notices. Edward M. Berger\'s obituary prints their surnames as Isaac Nemhauser, Nathaniel Nemhauser, Russell Berger, and Cora Berger. The notices do not say which grandchild is the parent of each great-grandchild, so those four are not separate people here. Source: https://brezniakfuneraldirectors.com/obituary-archive/edward-m-berger/', sources: ['Brezniak Funeral Directors'], links: [{ label: 'Obituary: Dorris (Reeves) Berger (Brezniak Funeral Directors)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/dorris-reeves-berger/' }, { label: 'Obituary of husband Edward M. Berger (Brezniak Funeral Directors)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/edward-m-berger/' }] },
  edward_p: { name: 'Edward Patashnick', initials: 'EP', rel: 'RELATIVE', branch: 'reeves', gender: 'M' },
  ruth_robie: { name: 'Ruth Olive \'Rollo\' Reeves', initials: 'RR', rel: 'GREAT AUNT/UNCLE', branch: 'reeves', gender: 'F', notes: 'Nickname Rollo.' },
  andy_r: { name: 'Abbott Reeves', initials: 'AR', rel: 'GREAT UNCLE', branch: 'reeves', gender: 'M', notes: 'Also called Andy, A.B., and A R. Husband of Carmen.' },
  bruce_r: { name: 'Bruce Reeves', initials: 'BR', rel: 'GREAT AUNT/UNCLE', branch: 'reeves', gender: 'M', died: 'Sep 15, 2024, Pittston, Maine', photo: 'photos/bruce_r.jpg', photoSource: 'https://www.centralmaine.com/2024/09/24/obituarybruce-manning-reeves-2/', notes: 'Bruce Manning Reeves. Eleanor Reeves\'s brother. Father of Phoebe Reeves. Died September 15, 2024, in Pittston, Maine, age 88. Survived by wife Polly, children Phoebe and Charlie, and three grandchildren: Elliott Reeves Eliopoulos, Nicholas, and Tessa. The obituaries do not say whether Phoebe or Charlie is the parent of each grandchild, so those three are not separate people here. Sources: https://www.centralmaine.com/2024/09/24/obituarybruce-manning-reeves-2/ and https://www.centralmaine.com/2024/10/23/obituarybruce-m-reeves/', sources: ['Central Maine'], links: [{ label: 'Obituary: Bruce Manning Reeves (Central Maine, Sep 24, 2024)', url: 'https://www.centralmaine.com/2024/09/24/obituarybruce-manning-reeves-2/' }, { label: 'Death notice: Bruce M. Reeves (Central Maine, Oct 23, 2024)', url: 'https://www.centralmaine.com/2024/10/23/obituarybruce-m-reeves/' }, { label: 'Obituary of daughter Dorris (Reeves) Berger, 2016 (Brezniak)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/dorris-reeves-berger/' }] },
  thomas_boyer: { name: 'Thomas Boyce', initials: 'TB', rel: 'RELATIVE', branch: 'reeves', gender: 'M' },
  jane_r: { name: 'June Reeves', initials: 'JR', rel: 'GREAT AUNT/UNCLE', branch: 'reeves', gender: 'F' },
  joseph_r: { name: 'Mr. Joseph', initials: 'J', rel: 'RELATIVE', branch: 'reeves', gender: 'M', notes: 'Surname only. First name unknown. Husband of Martha Reeves.' },
  martha_r: { name: 'Martha Reeves', initials: 'MR', rel: 'GREAT AUNT/UNCLE', branch: 'reeves', gender: 'F' },
  channing_r: { name: 'Channing Reeves', initials: 'CR', rel: 'GREAT AUNT/UNCLE', branch: 'reeves', gender: 'M' },
  ellen_berger: { name: 'Edward M. Berger', initials: 'EB', rel: 'RELATIVE', branch: 'reeves', gender: 'M', born: '1924', died: 'Jun 30, 2016', notes: 'Husband of Dorris Reeves Berger and father of Marci, Stephen, and Barbara. Died June 30, 2016, in Canton, formerly of Sharon. Born in 1924 to Max and Jennie Berger.', sources: ['Brezniak Funeral Directors'], links: [{ label: 'Obituary: Edward M. Berger (Brezniak Funeral Directors)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/edward-m-berger/' }] },
  david_r: { name: 'David Rachlin', initials: 'DR', rel: 'RELATIVE', branch: 'reeves', gender: 'M' },

  // Reeves grandchildren (1st Cousin Once Removed)
  susan_baptista: { name: 'Susan Chapman', initials: 'SC', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'F', notes: 'Maiden name Rachlin. Twin of Michael Rachlin, born about 1952. Norma Rachlin married David Rachlin in 1950, and the twins were born two years later. Spouse John Chapman. Norma\'s December 6, 2020 obituary prints "Susan Chapman (John)". Source: https://www.legacy.com/us/obituaries/thewesterlysun/name/norma-rachlin-obituary?id=8285675', sources: ['The Westerly Sun'], links: [{ label: 'Obituary of mother Norma Reeves Rachlin, 2020 (The Westerly Sun / Legacy)', url: 'https://www.legacy.com/us/obituaries/thewesterlysun/name/norma-rachlin-obituary?id=8285675' }] },
  michael_baptista: { name: 'Michael Rachlin', initials: 'MR', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'M', notes: 'Twin of Susan Chapman, born about 1952. Norma Rachlin married David Rachlin in 1950, and the twins were born two years later. Spouse Jenny. Norma\'s December 6, 2020 obituary prints "Michael Rachlin (Jenny)". Source: https://www.legacy.com/us/obituaries/thewesterlysun/name/norma-rachlin-obituary?id=8285675', sources: ['The Westerly Sun'], links: [{ label: 'Obituary of mother Norma Reeves Rachlin, 2020 (The Westerly Sun / Legacy)', url: 'https://www.legacy.com/us/obituaries/thewesterlysun/name/norma-rachlin-obituary?id=8285675' }] },
  ellen_reeves: { name: 'Ellen Gordon Reeves', initials: 'ER', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'F', notes: 'Daughter of William and Joan Reeves. Of New York City in 1998. Source: https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf Consultant at Institutions and Individuals, 1994 to present. Author of Can I Wear My Nosering to the Interview? Playwright and producer at The Hours After Project. Previously Executive Editor at The New Press and an NYU adjunct. Education: Lincoln School, 1965 to 1979; Harvard College, AB 1983, 1979 to 1983; Harvard Graduate School of Education, EdM 1986; Northeastern University, MA, 1986 to 1992. No birth date is recorded here.', sources: ['Rhode Island Jewish Historical Association', 'LinkedIn'], links: [{ label: 'Obituary of father William E. Reeves, 1998 (Rhode Island Jewish Historical Association)', url: 'https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf' }, { label: 'LinkedIn: Ellen Gordon Reeves', url: 'https://www.linkedin.com/in/ellengordonreeves/' }] },
  caroline_r2: { name: 'Caroline Beth Reeves', initials: 'CR', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'F', notes: 'Daughter of William and Joan Reeves. Of Boston in 1998. Source: https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf Of Boston, MA. Associate in Research at the Harvard Fairbank Center, 2011 to present. Historian of Chinese philanthropy. Education: Lincoln School; Harvard College, BA 1984; Université de Paris III, 1985; Harvard University, PhD 1998. No birth date is recorded here.', sources: ['Rhode Island Jewish Historical Association', 'LinkedIn'], links: [{ label: 'Obituary of father William E. Reeves, 1998 (Rhode Island Jewish Historical Association)', url: 'https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf' }, { label: 'LinkedIn: Caroline Beth Reeves', url: 'https://www.linkedin.com/in/carolinereeves/' }] },
  barbara_berger: { name: 'Barbara (Berger) Jackson', initials: 'BJ', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'F', notes: 'Daughter of Dorris and Edward Berger. Married Berne Jackson. No dates were given.' },
  stephen_berger: { name: 'Stephen James Berger', initials: 'SB', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'M', notes: 'Son of Dorris and Edward Berger. Married Pattie. Edward Berger\'s notice names her Patricia Russell Berger. No dates were given.' },
  jane_pasternak: { name: 'Jane Patashnick', initials: 'JP', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'F' },
  kent_pasternak: { name: 'Kent Patashnick', initials: 'KP', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'M', notes: 'Son of Ruth Olive Reeves and Edward Patashnick. Of Cheshire, CT. Software Developer. Education: Skidmore College, BA in Bio-Chemistry; University of New Hampshire School of Law, JD in IP Law. No birth date is recorded here.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Kent Patashnick', url: 'https://www.linkedin.com/in/kent-patashnick-35375056/' }] },
  scott_pasternak: { name: 'Scott Patashnick', initials: 'SP', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'M', notes: 'Son of Ruth Olive Reeves and Edward Patashnick. LinkedIn lists him as Scott L. Patashnick. Of Pittsfield, MA. Director at Cabot Scott USA. Education: University of Denver, BSBA in Accounting; University of New Hampshire School of Law, JD in Business and IP. No birth date is recorded here.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Scott L. Patashnick', url: 'https://www.linkedin.com/in/scott-l-patashnick-58b4576/' }] },
  polly_reeves: { name: 'Phoebe Reeves', initials: 'PR', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'F' },
  charlie_reeves: { name: 'Charlie Reeves', initials: 'CR', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'M' },
  kenneth_boyer: { name: 'Kenneth Boyce', initials: 'KB', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'M' },
  robert_reeves: { name: 'Robert Joseph', initials: 'RJ', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'M' },
  michael_reeves: { name: 'Michael Joseph', initials: 'MJ', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'M' },
  alex_reeves: { name: 'Alex Reeves', initials: 'AR', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'M' },
  catherine_reeves: { name: 'Catherine Reeves', initials: 'CR', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'F' },
  john_reeves: { name: 'Johnny Reeves', initials: 'JR', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'M' },
  e_reeves: { name: 'Elizabeth Reeves', initials: 'ER', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'F' },
  pamela_r: { name: 'Pamela Ress Reeves', initials: 'PR', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'F', notes: 'Daughter of William and Joan Reeves. Of Washington, DC in 1998. Source: https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf Of Washington, DC. Brown University Vice Chair and Vice Chancellor. President of Reeves Advisory, 2012 to present. Education: Brown University, BA; Yale University, MA in International Relations. No birth date is recorded here.', sources: ['Rhode Island Jewish Historical Association', 'LinkedIn'], links: [{ label: 'Obituary of father William E. Reeves, 1998 (Rhode Island Jewish Historical Association)', url: 'https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf' }, { label: 'LinkedIn: Pamela Ress Reeves', url: 'https://www.linkedin.com/in/pamela-reeves-64092a5/' }] },
  polly_reeves_wife: { name: 'Polly Reeves', initials: 'PR', rel: 'RELATIVE', branch: 'reeves', gender: 'F', notes: 'Wife of Bruce Manning Reeves. Daughter Phoebe Reeves is a separate person in the tree. Bruce\'s September 24, 2024 Central Maine obituary names his surviving wife as Polly. Source: https://www.centralmaine.com/2024/09/24/obituarybruce-manning-reeves-2/', sources: ['Central Maine'], links: [{ label: 'Obituary of husband Bruce Manning Reeves (Central Maine, Sep 24, 2024)', url: 'https://www.centralmaine.com/2024/09/24/obituarybruce-manning-reeves-2/' }] },
  jenny_rachlin: { name: 'Jenny Rachlin', initials: 'JR', rel: 'RELATIVE', branch: 'reeves', gender: 'F', notes: 'Spouse of Michael Rachlin, Norma Rachlin\'s twin son. Norma\'s December 6, 2020 obituary prints "Michael Rachlin (Jenny)". Source: https://www.legacy.com/us/obituaries/thewesterlysun/name/norma-rachlin-obituary?id=8285675', sources: ['The Westerly Sun'], links: [{ label: 'Obituary of mother-in-law Norma Reeves Rachlin, 2020 (The Westerly Sun / Legacy)', url: 'https://www.legacy.com/us/obituaries/thewesterlysun/name/norma-rachlin-obituary?id=8285675' }] },
  john_chapman: { name: 'John Chapman', initials: 'JC', rel: 'RELATIVE', branch: 'reeves', gender: 'M', notes: 'Spouse of Susan (Rachlin) Chapman, Norma Rachlin\'s twin daughter. Norma\'s December 6, 2020 obituary prints "Susan Chapman (John)". Source: https://www.legacy.com/us/obituaries/thewesterlysun/name/norma-rachlin-obituary?id=8285675', sources: ['The Westerly Sun'], links: [{ label: 'Obituary of mother-in-law Norma Reeves Rachlin, 2020 (The Westerly Sun / Legacy)', url: 'https://www.legacy.com/us/obituaries/thewesterlysun/name/norma-rachlin-obituary?id=8285675' }] },
  nell_lauritzen: { name: 'Ruth Lauritzen', initials: 'RL', rel: '2ND COUSIN ONCE REMOVED', branch: 'cohens', gender: 'F', notes: 'Descends from Samuel and Celia Cahners through two generations whose names are unknown.' },

  // Cahners descendants
  norman_c: { name: 'Norman Lee Cahners', initials: 'NC', rel: '1ST COUSIN TWICE REMOVED', branch: 'cohens', gender: 'M', born: 'Jun 5, 1914, Bangor, Maine', died: 'Mar 14, 1986', notes: 'American publisher, businessman, inventor, and philanthropist. Son of James A. Cahners and Kitty Cahners, and Minna Cahners\'s nephew, on Max\'s mother\'s side. He and Harvard teammate Milton Green qualified for the 1936 U.S. Olympic trials and boycotted them because the Games were in Nazi Germany. Oliver Greenwald\'s middle name remembers him. Confirmed WWII U.S. Navy veteran. Wife Helene Rabb Cahners. Children Robert, Nancy, and Andrew. Find a Grave lists son Robert Merill Cahners. Helene\'s 2012 notice names 14 grandchildren, including Kaplan step-grandchildren. Pamela Cahners\'s 2013 notice names Jared and Kimberly as Robert and Pamela\'s children, so those two are in the tree. The notice does not say which child is the parent of Phillip, Rachel, Daniel, Lauren, Benjamin, Nathaniel, Sarah, Elizabeth, Alec, Ted, Emily, and the second Benjamin, so those grandchildren are not separate people here.', photo: 'photos/norman_c.jpg', photoSource: 'https://archive.org/details/potpourri00unse_39/page/n67/mode/1up', sources: ['Wikipedia', 'United States Holocaust Memorial Museum', 'Find a Grave'], links: [{ label: 'Find a Grave: Norman Lee Cahners', url: 'https://www.findagrave.com/memorial/50225333/norman-lee-cahners' }, { label: 'Norman Cahners (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Norman_Cahners' }, { label: 'Obituary (New York Times, Mar 18, 1986)', url: 'https://www.nytimes.com/1986/03/18/obituaries/norman-l-cahners.html' }, { label: 'Obituary of brother Walter James Cahners (Brezniak)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/walter-james-cahners/' }, { label: 'Milton Green on the 1936 boycott (United States Holocaust Memorial Museum)', url: 'https://www.ushmm.org/exhibition/olympics/?content=american_boycotters_milton_green&lang=en' }] },
  fulton_c: { name: 'Fulton Cahners', initials: 'FC', rel: '1ST COUSIN TWICE REMOVED', branch: 'cohens', gender: 'M', notes: 'died young', born: 'Jan 30, 1917', died: 'Mar 15, 1966', links: [{ label: 'Find a Grave: Fulton Irving Cahners', url: 'https://www.findagrave.com/memorial/49878080/fulton_irving-cahners' }, { label: 'Obituary of brother Walter James Cahners (Brezniak)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/walter-james-cahners/' }] },
  hazel_c: { name: 'Mr. Harpel', initials: 'H', rel: 'RELATIVE', branch: 'cohens', gender: 'M', notes: 'Surname only. First name unknown. Husband of Charlotte Cahners.' },
  channing_c: { name: 'Charlotte Cahners', initials: 'CC', rel: '1ST COUSIN TWICE REMOVED', branch: 'cohens', gender: 'F', notes: 'Also Charlotte Cahners Harpel Glass.' },
  walter_c: { name: 'Walter Cahners', initials: 'WC', rel: '1ST COUSIN TWICE REMOVED', branch: 'cohens', gender: 'M', died: 'Apr 11, 2016 (aged 90)', notes: 'Walter James Cahners. Husband of Sue Schwartz Cahners for over 64 years. Father of Amy Cahners and Catherine Cahners. Sue died May 17, 2024.', photo: 'photos/walter_c.jpg', photoSource: 'https://brezniakfuneraldirectors.com/obituary-archive/walter-james-cahners/', photoCredit: 'Photo from the Brezniak Funeral Directors obituary of Walter James Cahners', sources: ['Brezniak Funeral Directors'], links: [{ label: 'Obituary: Walter James Cahners (Brezniak Funeral Directors)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/walter-james-cahners/' }, { label: 'Obituary: Sue S. Cahners (Brezniak Funeral Directors)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/sue-s-cahners/' }] },
  arthur_w: { name: 'Arthur Winn', initials: 'AW', rel: '1ST COUSIN TWICE REMOVED', branch: 'cohens', gender: 'M' },
  deidree_w: { name: 'Deidree Winn', initials: 'DW', rel: '1ST COUSIN TWICE REMOVED', branch: 'cohens', gender: 'F' },
  danny_w: { name: 'Danny Winn', initials: 'DW', rel: '1ST COUSIN TWICE REMOVED', branch: 'cohens', gender: 'M' },
  winn_c: { name: 'Mr. Winn', initials: 'W', rel: 'RELATIVE', branch: 'cohens', gender: 'M', notes: 'Surname only. First name unknown. Husband of Bertha Cahners.' },
  peter_petach: { name: 'Peter Cahners Harpel', initials: 'PH', rel: '2ND COUSIN ONCE REMOVED', branch: 'cohens', gender: 'M', born: '1936', died: '2003', notes: 'Dr. Peter Cahners Harpel. Son of Charlotte Cahners. Harvard College and Harvard Medical School. Chief of Hematology at Mount Sinai. Died at age 67. Wife Louise. Children John, Robert, and Elizabeth.', sources: ['Transactions of the American Clinical and Climatological Association'], links: [{ label: 'Memorial: Peter Cahners Harpel, 1936-2003', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1473150/' }] },

  // Morris Greenwald descendants
  dorothy_leitman: { name: 'Dorothy (Greenwald) Levison', initials: 'DL', rel: '1ST COUSIN TWICE REMOVED', branch: 'greenwald', gender: 'F', born: 'Sep 19, 1925', died: 'Feb 21, 2016, St. Louis, Missouri', notes: 'Samuel Greenwald\'s daughter. Baruch names her husband as Jules Levison. The 1959 notice prints Mrs. Dorothy Levison. Died February 21, 2016. Former president of the B\'nai El Sisterhood. Children Mark, Marci, and Marty. The 2016 notice names grandchildren Mariah, Samantha, Lila, Rivkah, Daniel, Matthew, Michelle, and Henry, and great-grandchildren Soren, Shayah, Aria, Asher, Cole, David, Spencer, Aiden, Davin, Laya, T.J., and Scarlett. Baruch\'s 2021 list places Shaya as the child of Rivkah and Yehudah Reichler, and Aria Honey Rosenberg and Asher Levi Rosenberg as the children of Daniel Scott Rosenberg and Jessica Honey Rosenberg. The other great-grandchildren named in the notice stay in this note because the list does not assign their parents.', sources: ['St. Louis Jewish Light'], links: [{ label: 'Obituary: Dorothy Greenwald Levison, St. Louis Jewish Light, Feb 22, 2016', url: 'https://stljewishlight.org/obituaries/dorothy-greenwald-levison/' }] },
  jules_levison: { name: 'Jules S. Levison', initials: 'JL', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', died: 'Jun 1, 2009', notes: 'Husband of Dorothy (Greenwald) Levison and father of Mark, Marci, and Marty. Died June 1, 2009. Served in the United States Army Air Corps during World War II.', sources: ['St. Louis Jewish Light'], links: [{ label: 'Death notice: Jules S. Levison, St. Louis Jewish Light, Jun 11, 2009', url: 'https://stljewishlight.org/obituaries/in-memory-of-42/' }] },
  marian_king: { name: 'Marion (Greenwald) Kling', initials: 'MK', rel: '1ST COUSIN TWICE REMOVED', branch: 'greenwald', gender: 'F', born: 'Nov 10, 1929', died: 'Sep 14, 2021, Arlington, Virginia', notes: 'Samuel Greenwald\'s daughter. Baruch spells her Marion and names her husband as Norman Kling. The 1959 notice prints Mrs. Marian Kling. The 2021 notice prints Marian Greenwald Kling. Born November 10, 1929. Died September 14, 2021, in Arlington, Virginia. Jewish Hospital School of Nursing graduate. Missouri state nursing home inspector and administrator. Children Barry, Susan, and Ruth. Baruch\'s 2021 list places Rebecca Ellen Kling and Sara Ann Kling with Barry, and Adam Paul Reardon and Jason Samuel Reardon with Susan and Kevin. Trevor James Reardon is Adam and Michelle\'s son. Benjamin, Jacob, Rachel, and Abigail stay in this note because the list does not assign their parents.', sources: ['Berger Memorial Chapel'], links: [{ label: 'Obituary: Marian Kling (Berger Memorial / Dignity Memorial, 2021)', url: 'https://www.dignitymemorial.com/obituaries/st-louis-mo/marian-kling-10357666' }] },
  norman_kling: { name: 'Norman Kling', initials: 'NK', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', died: 'Before Sep 14, 2021', notes: 'Husband of Marion (Greenwald) Kling and father of Barry, Susan, and Ruth. Marian\'s September 2021 notice names him as deceased. No death date was given.' },
  kay_sandeles: { name: 'Kay Sue (Greenwald) Sandweiss', initials: 'KS', rel: '1ST COUSIN TWICE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Morris and Belle Greenwald\'s daughter. Baruch\'s 2021 list names her Kay Sue Greenwald. Husband Gerald Morton Sandweiss. Children Charla, David, Brent, Ellen, and Barry.', sources: ['Baruch Greenwald family list, 2021'] },
  jerry_sandweiss: { name: 'Gerald Morton (Jerry) Sandweiss', initials: 'GS', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Kay Sue (Greenwald) Sandweiss and father of Charla, David, Brent, Ellen, and Barry. Connie Siegel Simon calls him Gerald. Baruch gave the name Jerry.', sources: ['Baruch Greenwald family list, 2021'] },
  charla_sandweiss: { name: 'Charla Norlene (Sandweiss) Hutkins', initials: 'CH', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Daughter of Kay Sue and Gerald Sandweiss. Husband Robert (Bob) Hutkins. Children Anna Beth and Jacob Harry Hutkins. Maiden name Sandweiss. The 2008 Greenwald/Steinberg family roots-trip list names her Charla Hutkins.', sources: ['Baruch Greenwald family list, 2021', '2008 Greenwald/Steinberg family roots-trip list'] },
  david_sandweiss: { name: 'David Lawrence Sandweiss', initials: 'DS', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', died: 'May 2005', notes: 'Son of Kay Sue and Gerald Sandweiss. Connie Siegel Simon names him of blessed memory. Died in May 2005, age 49, of Liberty, Missouri. The Kansas City Star family notice gives May 9, 2005. Wife Lana Blackburn (Tuck) Sandweiss. Children Abbi and Carli Sandweiss.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'Kansas City Star'], links: [{ label: 'Obituary: David Sandweiss, 2005 (Kansas City Star / Legacy)', url: 'https://www.legacy.com/us/obituaries/kansascity/name/david-sandweiss-obituary?id=4127376' }, { label: 'Family notice: David Lawrence Sandweiss, 2005 (Kansas City Star / Legacy)', url: 'https://www.legacy.com/us/obituaries/kansascity/name/david-sandweiss-obituary?id=4127377' }] },
  brent_sandweiss: { name: 'Brent Sandweiss', initials: 'BS', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Son of Kay Sue and Gerald Sandweiss. Wife Wendy Roemer. Children Samuel Gene and Sophie Belle Sandweiss.', sources: ['Baruch Greenwald family list, 2021'] },
  ellen_sandweiss: { name: 'Ellen Joy Sandweiss', initials: 'ES', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Daughter of Kay Sue and Gerald Sandweiss. Husband John Riegerix.', sources: ['Baruch Greenwald family list, 2021'] },
  barry_sandweiss: { name: 'Barry Owen Sandweiss', initials: 'BS', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Son of Kay Sue and Gerald Sandweiss. Wife Dana Friedman. Children Ethan Mathew and Levi Alan Sandweiss. The 2008 Greenwald/Steinberg family roots-trip list names Lenders One.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', '2008 Greenwald/Steinberg family roots-trip list'] },
  donald_siegel: { name: 'Donald Siegel', initials: 'DS', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Betty (Greenwald) Siegel. Baruch spells the surname Siegel. The earlier tree spelled it Siegal.' },
  betty_seigel: { name: 'Betty (Greenwald) Siegel', initials: 'BS', rel: '1ST COUSIN TWICE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Morris and Belle Greenwald\'s daughter, and Donald Siegel\'s wife. Baruch names her Betty. The earlier tree called her Bertha Siegal. Their daughter Connie is Connie Siegel. The earlier tree spelled her Connie Siegal.' },
  nathan_accident: { name: 'Nathan Kantor', initials: 'NK', rel: '1ST COUSIN TWICE REMOVED', branch: 'greenwald', gender: 'M', notes: 'early death by accident. The 1930 census lists grandson Nathan Kenter, age 4, in Ben and Kala Greenwald\'s household at 5205 Gilmore Ave, St. Louis, on the same lines as his mother Bertha. The index reads him as a son of the household head.' },
  meyer_gw: { name: 'Meyer S. Steinberg', initials: 'MS', rel: '1ST COUSIN TWICE REMOVED', branch: 'greenwald', gender: 'M', born: 'Apr 5, 1911, Shepetivka', died: '2004', notes: 'Son of Ida (Chaika) and Abraham Steinberg. Called Munya. Also known as Mejer Sztejnberg. Born April 5, 1911, in Shepetivka. Died in 2004. Wife Edna Wool. Children David, Bernard, and Miriam.', sources: ['Ivy Steinberg family chart, 2021'] },
  sid_steinberg: { name: 'Sol Steinberg', initials: 'SS', rel: '1ST COUSIN TWICE REMOVED', branch: 'greenwald', gender: 'M', born: 'Nov 20, 1913, Shepetivka', died: '1979', notes: 'Son of Ida (Chaika) and Abraham Steinberg. Called Syoma. Also known as Simcha Sztejnberg and Salomon. Born November 20, 1913, in Shepetivka. Died in 1979. Wife Leah Duggan. Children Risa and Phillip.', sources: ['Ivy Steinberg family chart, 2021'] },
  esther_rosen: { name: 'Esther (Steinberg) Rosen', initials: 'ER', rel: '1ST COUSIN TWICE REMOVED', branch: 'greenwald', gender: 'F', born: 'Dec 28, 1918, Shepetivka', notes: 'Daughter of Ida (Chaika) and Abraham Steinberg. Also known as Ester Steinberg. Born December 28, 1918, in Shepetivka. Husband Irvin Rosen. Children Anne and Miriam.', sources: ['Ivy Steinberg family chart, 2021'] },

  // Morris descendants - next gen
  david_monasch: { name: 'David Mosenkis', initials: 'DM', rel: 'RELATIVE', branch: 'greenwald', gender: 'M' },
  judith_siegel: { name: 'Nahariya (Judith Lynn) Siegel', initials: 'NS', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Nahariya means God\'s river in Hebrew. She changed her first name from Judith Lynn after a vision in a dream about 40 years ago. She is also a rabbi. Connie Siegel Simon spells the first name Nahariyah. The tree keeps Nahariya, the spelling Max chose on Dec 14.' },
  richard_simon: { name: 'Richard Simon', initials: 'RS', rel: 'RELATIVE', branch: 'greenwald', gender: 'M' },
  connie_singer: { name: 'Connie Siegel', initials: 'CS', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Connie Siegel Simon spells the surname Siegel. The earlier tree spelled it Siegal.' },
  bryan_seigel: { name: 'Brian Keith Siegel', initials: 'BS', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Connie Siegel Simon spells his name Brian Keith Siegel. The earlier tree spelled it Bryan Keith Siegal. He has never married.' },
  lori_seigel: { name: 'Lori Siegel', initials: 'LS', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Connie Siegel Simon spells the surname Siegel. The earlier tree spelled it Siegal. She has never married.' },
  amichai_s: { name: 'Amichai Shamay', initials: 'AS', rel: 'RELATIVE', branch: 'greenwald', gender: 'M' },
  odea_gw: { name: 'Odeia Greenwald', initials: 'OG', rel: 'HALF 1ST COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Baruch and Ora\'s daughter. Baruch spells her name Odeia.' },

  // Further Greenwald descendants
  joel: { name: 'Joel', initials: 'J', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', partner: true, notes: 'Partner of Sarah Mosenkis. They have never officially married and have no children. No surname was given. Connie Siegel Simon spells Sarah as Sara.' },
  sara_monasch: { name: 'Sarah Mosenkis', initials: 'SM', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Connie Siegel Simon spells her name Sara. The name in the tree stays Sarah. Her partner is Joel. They have never officially married and have no children. No surname was given for Joel.' },
  elan_monasch: { name: 'Eitan Noach Mosenkis', initials: 'EM', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', notes: 'Married to Leah. Their children are Yocheved, Aviel, Yonati, and Hananel. The children\'s surname is Mosenkis, following their father. Leah\'s surname was not given.' },
  leah_mosenkis: { name: 'Leah', initials: 'L', rel: 'RELATIVE', branch: 'greenwald', gender: 'F', notes: 'Wife of Eitan Noach Mosenkis and mother of Yocheved, Aviel, Yonati, and Hananel. No surname was given.' },
  yocheved_mosenkis: { name: 'Yocheved Mosenkis', initials: 'YM', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Daughter of Eitan Noach Mosenkis and Leah. The surname Mosenkis follows her father. No dates were given.' },
  aviel_mosenkis: { name: 'Aviel Mosenkis', initials: 'AM', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Son of Eitan Noach Mosenkis and Leah. The surname Mosenkis follows his father. No dates were given.' },
  yonati_mosenkis: { name: 'Yonati Mosenkis', initials: 'YM', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', notes: 'Child of Eitan Noach Mosenkis and Leah. The surname Mosenkis follows their father. Connie Siegel Simon did not say whether Yonati is a son or a daughter. No dates were given.' },
  hananel_mosenkis: { name: 'Hananel Mosenkis', initials: 'HM', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Son of Eitan Noach Mosenkis and Leah. The surname Mosenkis follows his father. No dates were given.' },
  samuel_herman: { name: 'Samuel Herman', initials: 'SH', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Eliana Belle Simon. They married in August 2026 and do not have children yet.' },
  eliana_simon: { name: 'Eliana Belle Simon', initials: 'ES', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Married Samuel Herman in August 2026. They do not have children yet.' },
  benjamin_simon: { name: 'Benjamin Micah Simon', initials: 'BS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', notes: 'Has not married.' },
  esther_shamep: { name: 'Esther Shamay', initials: 'ES', rel: 'HALF 2ND COUSIN', branch: 'greenwald', gender: 'F' },
  tamar_shamep: { name: 'Tamar Shamay Gorodesky', initials: 'TS', rel: 'HALF 2ND COUSIN', branch: 'greenwald', gender: 'F', notes: 'Odeia\'s second daughter. Married to Roi Gorodesky.' },
  roi_gorodesky: { name: 'Roi Gorodesky', initials: 'RG', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Tamar Shamay Gorodesky. No dates were given.' },
  haim_shamep: { name: 'Haim Shamay', initials: 'HS', rel: 'HALF 2ND COUSIN', branch: 'greenwald', gender: 'M' },

  // Farkas/Suzanne descendants
  bruce_farkas: { name: 'Bruce Farkas', initials: 'BF', rel: 'RELATIVE', branch: 'greenwald', gender: 'M' },
  debbie_farkas: { name: 'Debra Farkas', initials: 'DF', rel: '1ST COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F' },
  alan_farkas: { name: 'Alan Farkas', initials: 'AF', rel: '1ST COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M' },
  david_farkas: { name: 'David Farkas', initials: 'DF', rel: '1ST COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M' },
  ora_enosh: { name: 'Ora Enosh', initials: 'OE', rel: 'RELATIVE', branch: 'greenwald', gender: 'F' },
  aimee_weitz: { name: 'Aimee (Weitz) Farkas', initials: 'AF', rel: 'RELATIVE', branch: 'greenwald', gender: 'F', notes: 'Wife of Alan Farkas and mother of Amanda and Andrew. Maiden name Weitz. The 2008 Greenwald/Steinberg family roots-trip list names her Aimee Farkas.', sources: ['2008 Greenwald/Steinberg family roots-trip list'] },
  ariel_farkas: { name: 'Ariel', initials: 'A', rel: 'RELATIVE', branch: 'greenwald', gender: 'F', notes: 'Wife of Alan Farkas. No surname or dates were given. Aimee (Weitz) Farkas stays Alan\'s wife and the mother of Amanda and Andrew.' },
  leif_gw: { name: 'Leif Johnson', initials: 'LJ', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Suzanne Greenwald. Baruch Greenwald\'s 2021 family list names him Lief Johnson and places him in Rehovot, Israel. Bruce Farkas stays Suzanne\'s husband and the father of David, Alan, and Debra.', sources: ['Baruch Greenwald family list, 2021'] },
  avraham_st: { name: 'Avraham (Avi) Steinmetz', initials: 'AS', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Esther Greenwald and father of Tair, Adi, Matanya, and Shir. Called Avi. The 2008 Greenwald/Steinberg family roots-trip list names him Avi.', sources: ['2008 Greenwald/Steinberg family roots-trip list'] },
  esther_gw2: { name: 'Esther Greenwald', initials: 'EG', rel: 'HALF 1ST COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F' },
  mary_squires: { name: 'Mary Syzumio', initials: 'MS', rel: 'RELATIVE', branch: 'greenwald', gender: 'F' },
  mona_mcdonald: { name: 'Moira MacDonald', initials: 'MM', rel: 'RELATIVE', branch: 'greenwald', gender: 'F' },
  naomi_gw: { name: 'Naomi MacDonald', initials: 'NM', rel: '2ND COUSIN', branch: 'greenwald', gender: 'F', notes: 'The surname MacDonald is unconfirmed and should be checked with Aunt Suzanne.' },
  jonah_gw: { name: 'Jonah MacDonald', initials: 'JM', rel: '2ND COUSIN', branch: 'greenwald', gender: 'M', notes: 'The surname MacDonald is unconfirmed and should be checked with Aunt Suzanne.' },
  jacob_farkas: { name: 'Jacob Farkas', initials: 'JF', rel: '2ND COUSIN', branch: 'greenwald', gender: 'M' },
  shaina_ember: { name: 'Shayna Farkas', initials: 'SF', rel: '2ND COUSIN', branch: 'greenwald', gender: 'F' },
  amanda_farkas: { name: 'Amanda Farkas', initials: 'AF', rel: '2ND COUSIN', branch: 'greenwald', gender: 'F' },
  andrew_farkas: { name: 'Andrew Farkas', initials: 'AF', rel: '2ND COUSIN', branch: 'greenwald', gender: 'M' },
  tali_st: { name: 'Tair Levene', initials: 'TL', rel: 'HALF 2ND COUSIN', branch: 'greenwald', gender: 'F', notes: 'Esther Greenwald\'s first daughter, with Avraham (Avi) Steinmetz. Married to Yam Levene. The earlier tree called her Tair Steinmetz.' },
  yam_levene: { name: 'Yam Levene', initials: 'YL', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Tair Levene and father of Naomi. No dates were given.' },
  naomi_levene: { name: 'Naomi Levene', initials: 'NL', rel: 'HALF 2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Daughter of Tair Levene and Yam Levene. No dates were given.' },
  adi_st: { name: 'Adi Schwartzappel', initials: 'AS', rel: 'HALF 2ND COUSIN', branch: 'greenwald', gender: 'F', notes: 'Esther Greenwald\'s daughter, and Tair\'s sister. Married to Lavi Schwartzappel. Baruch gives Schwartzappel as his best guess for the married surname. The earlier tree called her Adi Steinmetz.' },
  lavi_schwartzappel: { name: 'Lavi Schwartzappel', initials: 'LS', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Adi Schwartzappel and father of Amalya. The surname Schwartzappel is Baruch\'s best guess. No dates were given.' },
  amalya_schwartzappel: { name: 'Amalya Schwartzappel', initials: 'AS', rel: 'HALF 2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Daughter of Adi and Lavi. The surname Schwartzappel is Baruch\'s best guess for Adi\'s married name. No dates were given.' },
  matanya_st: { name: 'Matanya Steinmetz', initials: 'MS', rel: 'HALF 2ND COUSIN', branch: 'greenwald' },
  shiri_st: { name: 'Shir Steinmetz', initials: 'SS', rel: 'HALF 2ND COUSIN', branch: 'greenwald', gender: 'F' },

  // Tolarsky descendants
  holocaust1: { name: 'Holocaust Survivor', initials: 'H', rel: '1ST COUSIN TWICE REMOVED', branch: 'hoffman', gender: 'M' },
  holocaust2: { name: 'Holocaust Survivor 2', initials: 'H', rel: '1ST COUSIN TWICE REMOVED', branch: 'hoffman', gender: 'M' },
  bernard_d: { name: 'Bernard Diamond', initials: 'BD', rel: '1ST COUSIN TWICE REMOVED', branch: 'tolarsky', gender: 'M', born: 'Jul 28, 1912, Denver, Colorado', died: 'May 6, 2009, Denver, Colorado', notes: 'Son of Jennie and Joseph Diamond. Husband of Charlotte (Altberger) Diamond and father of Felicia and Stephen. Married Charlotte on October 29, 1939, in Denver. Died May 6, 2009. The earlier tree put him under a separate Ira Diamond; Ira was Joseph.', sources: ['Intermountain Jewish News', '1930 United States Federal Census', 'Brenner Web Site', 'Geni World Family Tree'], links: [{ label: 'Obituary: Bernard Diamond, Intermountain Jewish News, May 14, 2009', url: 'https://www.ijn.com/bernard-diamond/' }] },
  charlotte_diamond: { name: 'Charlotte (Altberger) Diamond', initials: 'CD', rel: 'RELATIVE', branch: 'tolarsky', gender: 'F', born: '1917', died: '2016, Denver, Colorado', notes: 'Wife of Bernard Diamond and mother of Felicia and Stephen.', links: [{ label: 'Obituary (Feldman Mortuary, 2016)', url: 'https://feldmanmortuary.com/tribute/details/3012/Charlotte-Diamond/obituary.html' }] },
  edward_diamond: { name: 'Edward Diamond', initials: 'ED', rel: '1ST COUSIN TWICE REMOVED', branch: 'tolarsky', gender: 'M', notes: 'Son of Jennie and Joseph Diamond, and Bernard\'s brother. Not the father of Felicia and Stephen. Family memoir notes U.S. Army service in WWII.' },
  lamont_f: { name: 'Lamont Primock', initials: 'LP', rel: '1ST COUSIN TWICE REMOVED', branch: 'tolarsky', gender: 'M', notes: 'Son of Becky Tokarsky and Harry Primock. The earlier tree spelled the surname Frincola.' },
  yvonne_f: { name: 'Yvonne Primock', initials: 'YP', rel: '1ST COUSIN TWICE REMOVED', branch: 'tolarsky', gender: 'F', notes: 'Daughter of Becky Tokarsky and Harry Primock. The earlier tree spelled the surname Frincola.' },
  stanley_t: { name: 'Stanley Glickman', initials: 'SG', rel: '1ST COUSIN TWICE REMOVED', branch: 'tolarsky', gender: 'M', notes: 'Son of Minnie and Edward Glickman on the 1930 and 1940 censuses and on Geni. The earlier tree put him under Becky.', sources: ['1930 United States Federal Census', '1940 United States Federal Census', 'Geni World Family Tree'] },
  bernie_f: { name: 'Bernie Priver', initials: 'BP', rel: 'RELATIVE', branch: 'tolarsky', gender: 'M', notes: 'Husband of Marian Ethel (Primock) Priver. The earlier tree called him Bernie Frincola and placed him under Minnie Tokarsky.' },
  jeff_barber: { name: 'Jeff Barter', initials: 'JB', rel: '1ST COUSIN ONCE REMOVED', branch: 'hoffman', gender: 'M', notes: 'Dr. Jeff Barter. Maxine and Gerson\'s son. Gerson\'s 2012 notice names him Dr. Jeff (Sandy) Barter, of Denver. The unlinked Jeff on the Hoffman branch was the same person.' },
  felicia_diamond: { name: 'Felicia (Diamond) Bloom', initials: 'FB', rel: '2ND COUSIN ONCE REMOVED', branch: 'tolarsky', gender: 'F', notes: 'Daughter of Bernard and Charlotte Diamond. Bernard\'s 2009 notice and Charlotte\'s 2016 notice name her Felicia (Gene Bloom) Diamond. The tree uses Bloom as her married surname.' },
  steve_diamond: { name: 'Stephen (Steve) Diamond', initials: 'SD', rel: '2ND COUSIN ONCE REMOVED', branch: 'tolarsky', gender: 'M', died: '1995', notes: 'Stephen H. Diamond. Son of Bernard and Charlotte Diamond. Temple Emanuel plaque, 1995. Bernard\'s 2009 notice names Stephen\'s wife Jane and children Michael and Laurie. No birth date is recorded here.' },

  // Bloom/Toursley descendants
  marian_goldman: { name: 'Marian Goldman', initials: 'MG', rel: '1ST COUSIN TWICE REMOVED', branch: 'bloom', gender: 'F' },
  bill_archibald: { name: 'William (Bill) Archenhold', initials: 'WA', rel: 'RELATIVE', branch: 'bloom', gender: 'M', died: '2003', notes: 'Husband of Bernita (Bloom) Archenhold. The earlier tree read his surname as Archibald.', links: [{ label: 'Obituary (Feldman Mortuary, 2003)', url: 'https://feldmanmortuary.com/tribute/details/1808/William-Archenhold/obituary.html' }] },
  bernita_bloom: { name: 'Bernita (Bloom) Archenhold', initials: 'BA', rel: '1ST COUSIN TWICE REMOVED', branch: 'bloom', gender: 'F', notes: 'Will Bloom\'s 1960 obituary names his daughter Bernita Archenhold.', sources: ['United States Obituary Index from OldNews.com'] },
  eve_bloom: { name: 'Eve Bloom', initials: 'EB', rel: '1ST COUSIN TWICE REMOVED', branch: 'bloom', gender: 'F', notes: 'The same obituary, which is cut off, also names a daughter Evelyn. She may be Eve. Marian Goldman and Broome Bloom are not in the visible part of that obituary and stay from the earlier tree.' },
  esta_bloom: { name: 'Esta Bloom', initials: 'EB', rel: '1ST COUSIN TWICE REMOVED', branch: 'bloom', gender: 'F' },
  lee_gard: { name: 'Lee Gardenswartz', initials: 'LG', rel: '2ND COUSIN ONCE REMOVED', branch: 'bloom', gender: 'M', notes: 'Child of Rosyne and Nathan Gardenswartz. A 1956 notice names Leah Ellen, daughter of Mr. and Mrs. Nathan Gardenswartz, so Lee may be female. No birth date is recorded here. Of Los Angeles, CA. PhD. Partner at Emotional Intelligence and Diversity Institute.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Lee Gardenswartz', url: 'https://www.linkedin.com/in/leegardenswartz/' }] },
  beth_gard: { name: 'Beth (Gardenswartz) Ojena', initials: 'BO', rel: '2ND COUSIN ONCE REMOVED', branch: 'bloom', gender: 'F', notes: 'Daughter of Rosyne and Nathan Gardenswartz. Rosyne\'s 2016 notice names her Beth (Arthur) Ojena. A 1958 notice names Beth Zandra. No birth date is recorded here. Of Los Angeles, CA. Independent Educational Consultant / Education Management Professional.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Beth Ojena', url: 'https://www.linkedin.com/in/beth-ojena-64a96011/' }] },
  mary_gard: { name: 'Mark Gardenswartz', initials: 'MG', rel: '2ND COUSIN ONCE REMOVED', branch: 'bloom', gender: 'M', notes: 'Son of Rosyne and Nathan Gardenswartz. Rosyne\'s 2016 notice names him Mark (Brenda) Gardenswartz. The earlier tree misread his name as Mary. No birth date is recorded here. Of New York, NY. Physician.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Mark Gardenswartz', url: 'https://www.linkedin.com/in/mark-gardenswartz-76a56911/' }] },
  jill_gard: { name: 'Jill (Gardenswartz) Ebstein', initials: 'JE', rel: '2ND COUSIN ONCE REMOVED', branch: 'bloom', gender: 'F', notes: 'Daughter of Rosyne and Nathan Gardenswartz. Rosyne\'s 2016 notice names her Jill (Steve) Ebstein. Newton resident and principal of a marketing firm. She raised three children. A January 9, 2017 JewishBoston article says she raised three children and does not name them, so they are not separate people here. A January 23, 2024 column notes that her son got married. No birth date is recorded here. Source: https://www.jewishboston.com/jill-ebsteins-new-at-my-pace-collection-celebrates-mothers/ Of Boston, MA. Freelance writer at InsideSources, June 2018 to present, and Principal at SizedRight Marketing, May 2001 to present. Earlier roles at Grant Thornton, Citicorp, HP, Hologic, and SafeScience. Education: Wharton MBA.', sources: ['JewishBoston', 'Jill Ebstein', 'LinkedIn'], links: [{ label: 'Jill Ebstein\'s At My Pace collection, JewishBoston, Jan 9, 2017', url: 'https://www.jewishboston.com/jill-ebsteins-new-at-my-pace-collection-celebrates-mothers/' }, { label: 'Column: Weddings, Cohabitation, and How We Partner in 2024, Jan 23, 2024', url: 'https://jillebstein.substack.com/p/weddings-cohabitation-and-how-we' }, { label: 'LinkedIn: Jill Ebstein', url: 'https://www.linkedin.com/in/jill-ebstein-9097161/' }] },
  ian_gard: { name: 'Ian Gardenswartz', initials: 'IG', rel: '2ND COUSIN ONCE REMOVED', branch: 'bloom', gender: 'M', notes: 'Son of Rosyne and Nathan Gardenswartz. Rosyne\'s 2016 notice names him Ian (Anath) Gardenswartz. Marsha Gardenswartz, who died in 2008, stays his earlier wife. Marsha\'s June 26, 2008 Intermountain Jewish News notice names their children Hillary Gardenswartz of New York, Shana (David) Jacobs of Denver, and Noah Gardenswartz of Atlanta. No birth date is recorded here. Source: https://www.ijn.com/marsha-gardenswartz/', sources: ['Intermountain Jewish News'], links: [{ label: 'Obituary of wife Marsha Gardenswartz, Intermountain Jewish News, Jun 26, 2008', url: 'https://www.ijn.com/marsha-gardenswartz/' }] },
  wesley_gard: { name: 'Rabbi Wes Gardenswartz', initials: 'WG', rel: '2ND COUSIN ONCE REMOVED', branch: 'bloom', gender: 'M', notes: 'Wesley R. Gardenswartz, son of Rosyne and Nathan Gardenswartz. Rosyne\'s 2016 notice names him Wes (Shira Goodman) Gardenswartz. Senior Rabbi of Temple Emanuel of Newton. His Temple Emanuel profile names children Nat, Davide, Sam, and Jordana with wife Shira, and granddaughter Aya Naira Russo. The profile does not say which child is Aya\'s parent, so Aya is not a separate person here. Noah Gardenswartz, a comedian living in Las Vegas, named Rabbi Wes as his uncle in April 2026. Marsha Gardenswartz\'s 2008 notice names Noah as a child of Ian and Marsha. No birth date is recorded here. Source: https://www.templeemanuel.com/team/wesley-r-gardenswartz/', sources: ['Temple Emanuel of Newton'], links: [{ label: 'Profile: Wesley R. Gardenswartz, Temple Emanuel of Newton', url: 'https://www.templeemanuel.com/team/wesley-r-gardenswartz/' }] },
  marsha_b: { name: 'Marsha (Benjamin) Gardenswartz', initials: 'MG', rel: 'RELATIVE', branch: 'bloom', gender: 'F', born: 'Dec 12, 1953, Cleveland, Ohio', died: 'June 20, 2008, Denver, Colorado', notes: 'Married Ian Gardenswartz on Nov. 24, 1977. Mother-in-law Rosyne Gardenswartz. Her June 26, 2008 Intermountain Jewish News notice names children Hillary Gardenswartz of New York, Shana (David) Jacobs of Denver, and Noah Gardenswartz of Atlanta.', sources: ['Intermountain Jewish News'], links: [{ label: 'Obituary (Intermountain Jewish News, 2008)', url: 'https://www.ijn.com/marsha-gardenswartz/' }] },

  // Hoffman extended
  maxine_h: { name: 'Maxine Hoffman', initials: 'MH', rel: 'GREAT AUNT/UNCLE', branch: 'hoffman', gender: 'F', died: 'September 1971', notes: 'MyHeritage matches and Murray\'s obituary call her Maxine Barter. The family-site profile for Rose names only Murray; FamilySearch and the Brenner tree name Maxine as Rose\'s child. Married Gerson Barter on January 23, 1945. Died in September 1971. Rose Hoffman\'s March 13, 1981 notice says daughter Maxine Barter died about 1973. The tree keeps September 1971.', sources: ['FamilySearch Family Tree', 'Brenner Web Site', 'United States Obituary Index from Online Sources', 'Intermountain Jewish News'], links: [{ label: 'Obituary of husband Gerson Barter (Feldman Mortuary)', url: 'https://feldmanmortuary.com/tribute/details/2305/Gerson-Barter/obituary.html' }, { label: 'Obituary of husband Gerson Barter (IJN)', url: 'https://www.ijn.com/gerson-barter/' }, { label: 'Obituary of brother Murray Hoffman (Feldman Mortuary)', url: 'https://feldmanmortuary.com/tribute/details/3471/Murray-Hoffman/obituary.html' }] },
  bruce_barber: { name: 'Bruce Barter', initials: 'BB', rel: '1ST COUSIN ONCE REMOVED', branch: 'hoffman', gender: 'M', notes: 'Dr. Bruce Barter. Son of Maxine and Gerson Barter. Gerson\'s 2012 notice names him Dr. Bruce (Linda) Barter, of Missouri.' },
  mark_hoffman: { name: 'Mark Barter', initials: 'MB', rel: '1ST COUSIN ONCE REMOVED', branch: 'hoffman', gender: 'M', born: 'Oct 21, 1946, Denver, Colorado', died: 'Mar 3, 2026, Denver, Colorado', notes: 'Dr. Mark Barter. Son of Maxine and Gerson Barter. Born October 21, 1946, in Denver. Died March 3, 2026. Endocrinologist. Married Susan Barter in 1972. Children Garrett and Devra. Predeceased by a son, Mickey Barter. Grandchildren Izzy and Mira. The notice does not say which child is the parent of Izzy or Mira, so those grandchildren are not separate people here.', sources: ['Intermountain Jewish News'], links: [{ label: 'Obituary: Dr. Mark Barter, Intermountain Jewish News, Mar 12, 2026', url: 'https://www.ijn.com/obituaries-dr-mark-barter-mary-lou-rottman-asher-mozes/' }] },

  // === MyHeritage family site: Tokarski line, Łomża ===
  bendet_tok: { name: 'Bendet Baruch Tokarski', initials: 'BT', rel: '3RD GREAT-GRANDFATHER', branch: 'tolarsky', gender: 'M', born: 'Circa 1830, Suwalki, Poland', died: '1904, Łomża, Poland', notes: 'Father of Benjamin Tokarsky. Benjamin Tokarsky\'s Mount Nebo stone names his father Baruch Bendit (Dov).', sources: ['MyHeritage family site'] },
  raszka_tok: { name: 'Raszka (Zdanowicz) Tokarski', initials: 'RZ', rel: '3RD GREAT-GRANDMOTHER', branch: 'tolarsky', gender: 'F', born: 'Circa 1837, Lomza, Poland', died: 'Before 1886, Lomza, Poland', notes: 'Maiden name Zdanowicz is on Geni. The family site also lists her as mother of Chana and Yetta, both born in 1886, and says she died before 1886.', sources: ['MyHeritage family site', 'Geni World Family Tree'] },
  szmul_tok: { name: 'Szmul (Samuel) Hersz Tokarski', initials: 'ST', rel: '3RD GREAT UNCLE', branch: 'tolarsky', gender: 'M', born: 'Mar 24, 1856, Łomża, Poland', died: 'Oct 7, 1935, Łomża, Poland', notes: 'Remembered with their daughters on a memorial page placed by their surviving children (Ralph Tucker, Charlie Tucker, Jennie Bookbinder, and Sarah Grossman) in the 1957 Lomza Yizkor book (p. 353). They are memorialized as possible WWII / Holocaust or Eastern European pogrom victims, from the 1957 Lomza Yizkor book (p. 353) and Yad Vashem\'s murdered index. Yad Vashem indexes them as murdered, but family tree dates give Szmul\'s death as 1935 in Lomza and Frumi\'s as 1953 in Buffalo, so Holocaust death is unconfirmed.', sources: ['MyHeritage family site', 'Yad Vashem', 'Lomza Yizkor book, 1957'], links: [{ label: 'Yad Vashem: Shmuel Tokarski', url: 'https://collections.yadvashem.org/en/names/10915940' }, { label: 'Yad Vashem: Frume Tokarski', url: 'https://collections.yadvashem.org/en/names/10909844' }, { label: '1957 Lomza Yizkor book, memorial page 353', url: 'https://archive.org/details/nybc313861/page/n378/mode/1up' }] },
  frieda_tok: { name: 'Frumi (Frieda) Tokarski', initials: 'FT', rel: 'RELATIVE', branch: 'tolarsky', gender: 'F', born: 'Jan 7, 1862, Wizna, Poland', died: 'Aug 27, 1953, Buffalo, New York', notes: 'Born Buchbinder, also written Bookbinder. The family site also writes Frumi <Frona-Dnew>. Wife of Szmul, not a blood aunt. Remembered with their daughters on a memorial page placed by their surviving children (Ralph Tucker, Charlie Tucker, Jennie Bookbinder, and Sarah Grossman) in the 1957 Lomza Yizkor book (p. 353). They are memorialized as possible WWII / Holocaust or Eastern European pogrom victims, from the 1957 Lomza Yizkor book (p. 353) and Yad Vashem\'s murdered index. Yad Vashem indexes them as murdered, but family tree dates give Szmul\'s death as 1935 in Lomza and Frumi\'s as 1953 in Buffalo, so Holocaust death is unconfirmed. The New York State Death Index lists Frieda Tucker, age 88, using the surname of sons Ralph and Charlie, died August 27, 1953 in Buffalo, New York, state file 49820. That record confirms she died in Buffalo. The Yad Vashem and 1957 Yizkor reference remains noted as a memorial discrepancy.', sources: ['New York State Death Index', 'MyHeritage family site', 'Geni World Family Tree', 'Brenner Web Site', 'Yad Vashem', 'Lomza Yizkor book, 1957'], links: [{ label: 'Yad Vashem: Shmuel Tokarski', url: 'https://collections.yadvashem.org/en/names/10915940' }, { label: 'Yad Vashem: Frume Tokarski', url: 'https://collections.yadvashem.org/en/names/10909844' }, { label: '1957 Lomza Yizkor book, memorial page 353', url: 'https://archive.org/details/nybc313861/page/n378/mode/1up' }] },
  leah_levinsky: { name: 'Leah Myndla (Tokarski) Levinsky', initials: 'LL', rel: '3RD GREAT AUNT', branch: 'tolarsky', gender: 'F', born: '1858, Lomza, Poland', died: 'Oct 9, 1936, Chicago, Illinois', notes: 'Buried Waldheim Jewish Cemetery, Forest Park, Illinois. A gravestone gives birth about 1861; the family site says 1858.', sources: ['MyHeritage family site', 'BillionGraves'] },
  eliasz_tok: { name: 'Eliasz Tokarski', initials: 'ET', rel: '3RD GREAT UNCLE', branch: 'tolarsky', gender: 'M', born: 'Circa 1860, Lomza, Poland', died: '1866, Lomza, Poland', sources: ['MyHeritage family site'] },
  ida_kroch: { name: 'Ida (Chaja) Krochmalczyk', initials: 'IK', rel: '3RD GREAT AUNT', branch: 'tolarsky', gender: 'F', born: '1862, Lomza, Poland', notes: 'Born Tokarski.', sources: ['MyHeritage family site'] },
  jacob_jaffe: { name: 'Jacob Jaffe', initials: 'JJ', rel: '3RD GREAT UNCLE', branch: 'tolarsky', gender: 'M', born: '1876', died: '1944', notes: 'Born Tokarski. The family site gives the same birth year for his brother Hyman.', sources: ['MyHeritage family site', 'Geni World Family Tree'] },
  hyman_tok: { name: 'Hyman Tokarsky', initials: 'HT', rel: '3RD GREAT UNCLE', branch: 'tolarsky', gender: 'M', born: '1876, Lomza, Poland', died: 'Jan 23, 1943, Chicago, Illinois', notes: 'Born Tokarski.', sources: ['MyHeritage family site'] },
  chana_judes: { name: 'Chana Judes', initials: 'CJ', rel: '3RD GREAT AUNT', branch: 'tolarsky', gender: 'F', born: '1886, Lomza, Poland', died: 'Sep 30, 1970, Chicago, Illinois', notes: 'Born Tokarski.', sources: ['MyHeritage family site'] },
  yetta_bakst: { name: 'Yetta (Jenta) Bakst', initials: 'YB', rel: '3RD GREAT AUNT', branch: 'tolarsky', gender: 'F', born: '1886, Lomza, Poland', died: 'Dec 15, 1960, Ohio', notes: 'Born Tokarski.', sources: ['MyHeritage family site'] },
  eliz_melnick: { name: 'Elizabeth (Bejla, Baki) Melnick', initials: 'EM', rel: '1ST COUSIN 3 TIMES REMOVED', branch: 'tolarsky', gender: 'F', born: 'Mar 10, 1879, Lomza, Poland', died: 'Apr 13, 1928, Brooklyn, New York', notes: 'Born Tokarski. The New York City Death Index lists Bella Melnick, age 48, died April 13, 1928 in Brooklyn, certificate 8303. The family site had said 1925; the tree now keeps the 1928 index date. She was buried at Mount Judah Cemetery in the same society plot group as husband David Melnick, who was buried April 13, 1944. The memorial gives her married name as Bela, married to David Melnik. She is memorialized as a possible WWII / Holocaust or Eastern European pogrom victim, from the 1957 Lomza Yizkor book (p. 353) and Yad Vashem\'s murdered index. Yad Vashem indexes her as murdered from the Yizkor book, which conflicts with the 1928 Brooklyn death record.', sources: ['MyHeritage family site', 'Yad Vashem', 'Lomza Yizkor book, 1957'], links: [{ label: 'Yad Vashem: Bela Tokarski', url: 'https://collections.yadvashem.org/en/names/10909845' }, { label: '1957 Lomza Yizkor book, memorial page 353', url: 'https://archive.org/details/nybc313861/page/n378/mode/1up' }] },
  gittel_book: { name: 'Gittel (Jennie) Bookbinder', initials: 'GB', rel: '1ST COUSIN 3 TIMES REMOVED', branch: 'tolarsky', gender: 'F', born: 'May 5, 1881, Łomża, Poland', died: 'Circa 1966, Buffalo, New York', notes: 'Born Tokarski.', sources: ['MyHeritage family site'] },
  rose_reback: { name: 'Rose Reback', initials: 'RR', rel: '1ST COUSIN 3 TIMES REMOVED', branch: 'tolarsky', gender: 'F', born: 'June 8, 1884, Lomza, Poland', notes: 'Born Tokarski. No death date on the family site. The memorial gives her married name as Rouz, married to Srulke Ribar. She is memorialized as a possible WWII / Holocaust or Eastern European pogrom victim, from the 1957 Lomza Yizkor book (p. 353) and Yad Vashem\'s murdered index. Yad Vashem indexes her as murdered from the Yizkor book. The tree has no death date. Unconfirmed lead: the New York State Death Index lists Rose Reback, age 68, died February 2, 1956 in Buffalo, file 8625. Unconfirmed lead: Find a Grave lists a Rose Reback who died May 31, 1950 at Waldheim Cemetery in Forest Park, Illinois. Neither lead is confirmed to be this Rose, and the tree still has no death date.', sources: ['Find a Grave', 'New York State Death Index', 'MyHeritage family site', 'Yad Vashem', 'Lomza Yizkor book, 1957'], links: [{ label: 'Yad Vashem: Rouz Ribak (nee Tokarski)', url: 'https://collections.yadvashem.org/en/names/10909849' }, { label: '1957 Lomza Yizkor book, memorial page 353', url: 'https://archive.org/details/nybc313861/page/n378/mode/1up' }] },
  ida_richmond: { name: 'Ida (Odis) Richmond', initials: 'IR', rel: '1ST COUSIN 3 TIMES REMOVED', branch: 'tolarsky', gender: 'F', born: 'Circa 1888, Lomza, Poland', died: '1954, Chicago, Illinois', notes: 'Born Tokarski. The memorial gives her married name as Ades, married to Dave Richmond. She is memorialized as a possible WWII / Holocaust or Eastern European pogrom victim, from the 1957 Lomza Yizkor book (p. 353) and Yad Vashem\'s murdered index. Yad Vashem indexes her as murdered from the Yizkor book, conflicting with the tree death date (1954 in Chicago). Husband David Richmond\'s 1944 Illinois death record lists him as a painter, born about 1884 in Lomza, Poland, died April 13, 1944 at 1245 S Sawyer Ave, Chicago. David is not a separate person in the tree.', sources: ['FamilySearch', 'MyHeritage family site', 'Yad Vashem', 'Lomza Yizkor book, 1957'], links: [{ label: 'Illinois death record of husband David Richmond, 1944', url: 'https://www.familysearch.org/ark:/61903/1:1:Q2MD-647W' }, { label: 'Yad Vashem: Ades Richmond (nee Tokarski)', url: 'https://collections.yadvashem.org/en/names/10909850' }, { label: '1957 Lomza Yizkor book, memorial page 353', url: 'https://archive.org/details/nybc313861/page/n378/mode/1up' }] },
  charlie_tucker: { name: 'Charlie Tucker', initials: 'CT', rel: '1ST COUSIN 3 TIMES REMOVED', branch: 'tolarsky', gender: 'M', born: 'Oct 15, 1892, Lomza, Poland', died: 'Apr 5, 1984, Miami, Florida', notes: 'Born Tokarski. A 1917 draft card calls him Charles Tokarski.', sources: ['MyHeritage family site', 'United States, World War I Draft Registrations, 1917-1918'] },
  sarah_grossman: { name: 'Sarah Grossman', initials: 'SG', rel: '1ST COUSIN 3 TIMES REMOVED', branch: 'tolarsky', gender: 'F', born: '1893, Lomza, Poland', died: '1977, Chicago, Illinois', notes: 'Born Tokarski.', sources: ['MyHeritage family site'] },
  ralph_tucker: { name: 'Ralph Tucker', initials: 'RT', rel: '1ST COUSIN 3 TIMES REMOVED', branch: 'tolarsky', gender: 'M', born: 'Jan 18, 1898, Lomza, Poland', died: 'Sep 14, 1991, New York, New York', notes: 'Born Tokarski.', sources: ['MyHeritage family site'] },
  rashke_tok: { name: 'Rashke Tokarski', initials: 'RT', rel: '1ST COUSIN 3 TIMES REMOVED', branch: 'tolarsky', gender: 'F', born: 'Circa 1900, Lomza, Poland', died: 'Circa 1905, Lomza, Poland', sources: ['MyHeritage family site'] },

  jennie_diamond: { name: 'Jennie (Tokarsky) Diamond', initials: 'JD', rel: '2ND GREAT AUNT', branch: 'tolarsky', gender: 'F', born: '1889, New York, New York', died: '1949, Denver, Colorado', notes: 'Death year 1949 is from the Brenner tree. The family site says she died in Denver and does not give the year. The 1910 census lists Jennie, age 22, in Benjamin and Esther Tokarsky\'s household at 2715 Arapahoe St, Denver. Esther Tokarsky\'s April 19, 1940 Intermountain Jewish News notice names Mrs. Joseph Diamond among the six children.', sources: ['MyHeritage family site', 'Brenner Web Site', '1910 United States Federal Census'] },
  joseph_diamond: { name: 'Joseph H. Diamond', initials: 'JD', rel: 'RELATIVE', branch: 'tolarsky', gender: 'M', born: '1886, Pennsylvania', notes: 'Husband of Jennie Tokarsky and father of Bernard and Edward. The earlier tree\'s Ira Diamond was this same person.', sources: ['MyHeritage family site'] },
  harry_primock: { name: 'Harry Howard Primock', initials: 'HP', rel: 'RELATIVE', branch: 'tolarsky', gender: 'M', born: 'Dec 6, 1881', died: 'Oct 20, 1932, Phoenix, Arizona', sources: ['MyHeritage family site'] },
  paul_primock: { name: 'Paul H. Primock', initials: 'PP', rel: '1ST COUSIN TWICE REMOVED', branch: 'tolarsky', gender: 'M', notes: 'Named as a son of Harry and Rebecca on the 1930 census. An Arizona certificate for a son of Harry gives 1913–1963 and does not print the first name, so that death is not attached here. Confirmed WWII U.S. Army veteran, serial 39857852. He enlisted in Phoenix, Arizona on March 17, 1943.', sources: ['National Archives WWII Army enlistment records', '1930 United States Federal Census'], links: [{ label: 'WWII Army enlistment record, Paul H. Primock', url: 'https://aad.archives.gov/aad/record-detail.jsp?dt=893&rid=8162918' }] },
  marian_priver: { name: 'Marian Ethel (Primock) Priver', initials: 'MP', rel: '1ST COUSIN TWICE REMOVED', branch: 'tolarsky', gender: 'F', notes: 'Daughter of Rebecca and Harry. Geni, FamilySearch, and the Brenner tree name her. No birth year is in the extract; her parents were born in 1881 and 1890.', sources: ['Geni World Family Tree', 'FamilySearch Family Tree', 'Brenner Web Site'] },

  rosyne_g: { name: 'Rosyne Miriam (Bloom) Gardenswartz', initials: 'RG', rel: '1ST COUSIN TWICE REMOVED', branch: 'bloom', gender: 'F', born: 'Oct 1, 1924, Colorado', died: 'Oct 3, 2016, Denver, Colorado', notes: 'Daughter of Shirley and William Bloom. Married Nathan "Dempsey" Gardenswartz on March 15, 1941. The surname is Gardenswartz. Her 2016 notice names children Lee, Beth (Arthur) Ojena, Mark (Brenda) Gardenswartz, Ian (Anath) Gardenswartz, Jill (Steve) Ebstein, and Wes (Shira Goodman) Gardenswartz, and 14 grandchildren and 12 great-grandchildren. The 2016 notice does not name those later generations. Later sources name grandchildren Hillary, Shana, and Noah Gardenswartz, and Nat, Davide, Sam, and Jordana Gardenswartz, who are now in the tree. Jill\'s three children stay unnamed. Wesley\'s granddaughter Aya Naira Russo is named without a parent, so she is not a separate person here.', sources: ['MyHeritage family site', 'United States Obituary Index from OldNews.com'], links: [{ label: 'Obituary (Intermountain Jewish News, 2016)', url: 'https://www.ijn.com/rosyne-gardenswartz-obit/' }] },
  nathan_gardenswartz: { name: 'Nathan W. "Dempsey" Gardenswartz', initials: 'NG', rel: 'RELATIVE', branch: 'bloom', gender: 'M', born: 'Aug 13, 1915', died: 'Dec 14, 1981', notes: 'Nickname Dempsey. Husband of Rosyne Bloom. The earlier duplicate "Nathan Gardenschwartz (Dempsey)" was this person.', sources: ['MyHeritage family site'] },
  sam_gardenswartz: { name: 'Sam B. Gardenswartz', initials: 'SG', rel: 'RELATIVE', branch: 'bloom', gender: 'M', born: 'Sep 15, 1888, Russia', died: 'Feb 22, 1962', sources: ['MyHeritage family site'] },
  sarah_leba: { name: 'Sarah Leba (Rosenberg) Gardenswartz', initials: 'SG', rel: 'RELATIVE', branch: 'bloom', gender: 'F', born: 'July 10, 1891, Russia', died: 'June 15, 1984', notes: 'Maiden name Rosenberg is on Geni and FamilySearch.', sources: ['MyHeritage family site', 'Geni World Family Tree', 'FamilySearch Family Tree'] },

  // Dec 26, 2026: verified ancestors and downward relatives
  avraham_kraiselman: { name: 'Avraham (Abraham) Kraiselman', initials: 'AK', rel: '3RD GREAT-GRANDFATHER', branch: 'gerstein', gender: 'M', notes: 'Father of Feiga (Kraiselman) Gerstein Hoffman. Her 1967 Missouri death certificate, number 67-0003754, names her father Abr. Kraiselman. Her Chesed Shel Emeth headstone reads פייגה בת ר\' אברהם, Feiga, daughter of Reb Avraham.', sources: ['Missouri death certificate, 1967', 'BillionGraves'], links: [{ label: '1967 Missouri death certificate of daughter Feiga Gerstein Hoffman', url: 'https://www.sos.mo.gov/images/archives/deathcerts/1967/1967_00003754.PDF' }, { label: 'Headstone of daughter Feiga Hoffman, BillionGraves', url: 'https://billiongraves.com/grave/Feiga-Hoffman/604246' }] },
  ada_e: { name: 'Ada', initials: 'A', rel: '3RD GREAT-GRANDMOTHER', branch: 'eisenberg', gender: 'F', notes: 'Mother of Fannie (Slivko) Eisenberg. Fannie\'s 1969 Missouri death certificate, number 69-005064, names her father Nisel Slivko and her mother Ada. Ada\'s maiden name is not on that certificate.', sources: ['Missouri death certificate, 1969'], links: [{ label: '1969 Missouri death certificate of daughter Fannie Eisenberg', url: 'https://www.sos.mo.gov/images/archives/deathcerts/1969/1969_00005064.PDF' }] },
  marc_helfer: { name: 'Marc Helfer', initials: 'MH', rel: 'RELATIVE', branch: 'gerstein', gender: 'M', notes: 'Husband of Sally Ann (Gerstein) Helfer. Sidney Gerstein\'s 1973 notice names her Sally Ann (Mrs. Marc) Helfer. No dates were given.' },
  david_weinhaus: { name: 'David Weinhaus', initials: 'DW', rel: '2ND GREAT UNCLE', branch: 'weinhaus', gender: 'M', born: 'May 16, 1916, Lida, Poland', died: 'Feb 27, 2007, St. Louis, Missouri', notes: 'Leah Weinhaus Greenwald\'s brother, named Dave Weinhaus in Leah\'s 1949 notice. Born May 16, 1916, in Lida, Poland, on the 1940 WWII draft card. Son of the late Gdalia and the late Sosia Weinhaus. The Social Security index names his parents as Gdalia Weinhaus and Sophie Kazdan. In 1940 he lived with Frank and Leah at 6431 Cates Ave. The 1950 census lists him on Berick Dr, University City, with wife Faye and sons Frederick and Harold. Died February 27, 2007. Husband of Leonor Weinhaus and the late Faye Weinhaus. Father of Fred, Harold, and Larry Weinhaus. His notice also names Sandy Blustein and Michael Stewart. Leonor\'s 2016 notice names her previous husband Sidney Salada, and names Sandra Salada Blustein and Michael Salada as her own children, and Fred, Harold, and Larry as her stepsons. Those Salada children are not separate people in the tree. Grandchildren Jaime Weinhaus Wilensky, Matt Weinhaus, and Ben Weinhaus. The notices do not say which son is the parent of each grandchild, so those grandchildren are not separate people here. Jaime (Weinhaus) Wilensky is of Charlotte, NC. Digital Creator and UX Leader. Southern Company, 22+ years: HR Solutions Support Supervisor, December 2024 to present; previously HR Web/UX Analyst in Atlanta, 2004 to 2025; earlier contract web developer at Georgia Power, 2002 to 2004. Education: Michigan State University. LinkedIn: https://www.linkedin.com/in/jwilensky/', sources: ['U.S. WWII draft registration', '1940 United States Federal Census', '1950 United States Federal Census', 'Social Security Death Index', 'St. Louis Jewish Light', 'LinkedIn'], links: [{ label: 'WWII draft card, Dave Weinhaus', url: 'https://www.ancestry.com/search/collections/2238/records/15281245' }, { label: 'Obituary: David Weinhaus, St. Louis Jewish Light, Mar 7, 2007', url: 'https://stljewishlight.org/obituaries/in-memory-of-150/' }, { label: 'Obituary: Leonor Weinhaus, St. Louis Jewish Light, Jan 5, 2017', url: 'https://stljewishlight.org/obituaries/leonor-weinhaus/' }, { label: 'LinkedIn: Jaime Wilensky', url: 'https://www.linkedin.com/in/jwilensky/' }] },
  faye_weinhaus: { name: 'Faye Weinhaus', initials: 'FW', rel: 'RELATIVE', branch: 'weinhaus', gender: 'F', died: 'Before Feb 27, 2007', notes: 'First wife of David Weinhaus. His 2007 notice names the late Faye Weinhaus, and names David as son-in-law of the late Gertrude Bortnick. Mother of Fred, Harold, and Larry, whom Leonor names as her stepsons. No death date was given.' },
  leonor_weinhaus: { name: 'Leonor Weinhaus', initials: 'LW', rel: 'RELATIVE', branch: 'weinhaus', gender: 'F', born: 'Sep 18, 1923, Granite City, Illinois', died: 'Nov 26, 2016, Redmond, Washington', notes: 'Second wife of David Weinhaus. Previously married to Sidney Salada. David\'s notice spells her Leanor. Her own notice spells her Leonor and Lea. Born September 18, 1923, in Granite City, Illinois. Died November 26, 2016, in Redmond, Washington. Her notice names daughter Sandra Salada Blustein and son Michael Salada. Those Salada children are David Weinhaus\'s stepchildren, so they are not separate people in the tree. Fred, Harold, and Larry Weinhaus are her stepsons. Source: https://web.archive.org/web/20231001111219/https://stljewishlight.org/obituaries/leonor-weinhaus/', sources: ['St. Louis Jewish Light'], links: [{ label: 'Obituary: Leonor Weinhaus, St. Louis Jewish Light, Jan 5, 2017', url: 'https://stljewishlight.org/obituaries/leonor-weinhaus/' }, { label: 'Obituary: Leonor Weinhaus, St. Louis Jewish Light, Jan 5, 2017 (archived)', url: 'https://web.archive.org/web/20231001111219/https://stljewishlight.org/obituaries/leonor-weinhaus/' }] },
  fred_weinhaus: { name: 'Fred Weinhaus', initials: 'FW', rel: '1ST COUSIN TWICE REMOVED', branch: 'weinhaus', gender: 'M', notes: 'Son of David Weinhaus and the late Faye Weinhaus. Leonor Weinhaus names him as a stepson. No dates were given. Of Sunnyvale, CA. No birth date is recorded here.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Fred Weinhaus', url: 'https://www.linkedin.com/in/fred-weinhaus-ba4311344/' }] },
  harold_weinhaus: { name: 'Harold Weinhaus', initials: 'HW', rel: '1ST COUSIN TWICE REMOVED', branch: 'weinhaus', gender: 'M', notes: 'Son of David Weinhaus. David\'s 2007 notice names him Harold (Margi) Weinhaus. No dates were given. LinkedIn lists him as Harry Weinhaus. Of Farmington Hills / Farmington, MI. Lead Engineer and Lead Manufacturing Engineer at ASC Inc./SVAC, 2003 to present. Previously Program Manager-Sales Engineer at Unified Systems, 2000 to 2003; President at Engineered Tooling Services, 1990 to 2000; Sr. Market Development Representative at Lord Corporation, 1985 to 1990; and engineering and account roles at Budd Company Plastics Division, 1972 to 1985. Education: Michigan State University. LinkedIn mutual connections include Joshua Greenwald and Gary Berdowski. No birth date is recorded here.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Harry Weinhaus', url: 'https://www.linkedin.com/in/harry-weinhaus-36229411/' }] },
  margi_weinhaus: { name: 'Margi Weinhaus', initials: 'MW', rel: 'RELATIVE', branch: 'weinhaus', gender: 'F', notes: 'Wife of Harold Weinhaus. No dates were given.' },
  larry_weinhaus: { name: 'Larry H. Weinhaus', initials: 'LW', rel: '1ST COUSIN TWICE REMOVED', branch: 'weinhaus', gender: 'M', notes: 'Dr. Larry H. Weinhaus. Son of David Weinhaus. David\'s 2007 notice names him Larry (Carolyn) Weinhaus. Pediatric cardiologist. No dates were given. Of Verona / Madison area, WI. Physician Specialist, Pediatric Cardiology at SSM Health, retired 2017. No birth date is recorded here.', sources: ['St. Louis Jewish Light', 'LinkedIn'], links: [{ label: 'Physician profile: Larry H. Weinhaus (U.S. News)', url: 'https://health.usnews.com/doctors/larry-weinhaus-387949' }, { label: 'LinkedIn: Larry Weinhaus', url: 'https://www.linkedin.com/in/larry-weinhaus-606b55319/' }] },
  carolyn_weinhaus: { name: 'Carolyn Weinhaus', initials: 'CW', rel: 'RELATIVE', branch: 'weinhaus', gender: 'F', notes: 'Wife of Larry Weinhaus. No dates were given.' },
  mark_levison: { name: 'Mark Howard Levison', initials: 'ML', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Son of Dorothy and Jules Levison. Baruch\'s 2021 list names him Mark Howard Levison. Married Cheryl Levison. Christina Usher is the mother of Mariah, Samantha, and Lila. Dorothy\'s 2016 notice names Mark (Cheryl) Levison and, among the grandchildren, Mariah, Samantha, and Lila Levison. A 2010 column by Mark Levison calls Mariah and Lila two of his three girls. Attorney at Lashly and Baer in St. Louis. The 2008 Greenwald/Steinberg family roots-trip list also names Lathrop Gage.', sources: ['St. Louis Jewish Light', 'Lashly and Baer', 'Baruch Greenwald family list, 2021', '2008 Greenwald/Steinberg family roots-trip list'], links: [{ label: 'Biography: Mark H. Levison (Lashly and Baer)', url: 'https://www.lashlybaer.com/mark-h-levison/' }] },
  cheryl_levison: { name: 'Cheryl Levison', initials: 'CL', rel: 'RELATIVE', branch: 'greenwald', gender: 'F', notes: 'Wife of Mark Howard Levison. Christina Usher is the mother of Mariah, Samantha, and Lila.', sources: ['Baruch Greenwald family list, 2021'] },
  marci_rosenberg: { name: 'Marci (Levison) Rosenberg', initials: 'MR', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Daughter of Dorothy and Jules Levison. Jules\'s 2009 notice names her Marci (Dr. David) Rosenberg. Mother of Rivkah and Daniel. No dates were given.' },
  david_rosenberg: { name: 'David Rosenberg', initials: 'DR', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Marci Levison Rosenberg. Jules Levison\'s 2009 notice names him Dr. David Rosenberg. No dates were given.' },
  marty_levison: { name: 'Marty Levison', initials: 'ML', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Son of Dorothy and Jules Levison. Married Marilyn. Dorothy\'s notice names Matthew (April) Levison, Michelle (Mike) Rosch, and Henry (Jamie) Levison after Marci\'s children. Mark Levison\'s children are the three daughters named above, so Matthew, Michelle, and Henry are Marty and Marilyn\'s children. No dates were given.' },
  marilyn_levison: { name: 'Marilyn (Mirowitz) Levison', initials: 'ML', rel: 'RELATIVE', branch: 'greenwald', gender: 'F', notes: 'Wife of Marty Levison. Maiden name Mirowitz. Baruch\'s 2021 list names her Marilyn Mirowitz. The 2008 Greenwald/Steinberg family roots-trip list names Parkway Schools in St. Louis.', sources: ['Baruch Greenwald family list, 2021', '2008 Greenwald/Steinberg family roots-trip list'] },
  mariah_levison: { name: 'Mariah Levison', initials: 'ML', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Daughter of Mark Howard Levison and Christina Usher. Dorothy\'s notice names her Mariah (Kyle Onan).' },
  kyle_onan: { name: 'Kyle Onan', initials: 'KO', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Mariah Levison. No dates were given.' },
  samantha_levison: { name: 'Samantha Levison', initials: 'SL', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Daughter of Mark Howard Levison and Christina Usher. Librarian, Brentwood Public Library, St. Louis, MO.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Samantha Levison', url: 'https://www.linkedin.com/in/samantha-levison-b36159198/' }] },
  lila_levison: { name: 'Lila Levison', initials: 'LL', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Daughter of Mark Howard Levison and Christina Usher.' },
  rivkah_reichler: { name: 'Rivkah (Rosenberg) Reichler', initials: 'RR', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Daughter of Marci and David Rosenberg. Dorothy\'s notice names her Rivkah (Yehudah) Reichler. No dates were given. Student at Saint Louis University. No birth date is recorded here.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Rivkah Reichler', url: 'https://www.linkedin.com/in/rivkah-reichler-91942949/' }] },
  yehudah_reichler: { name: 'Yehudah Reichler', initials: 'YR', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Rivkah Reichler. No dates were given.' },
  daniel_rosenberg: { name: 'Daniel Scott Rosenberg', initials: 'DR', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', notes: 'Son of Marci and David Rosenberg. Dorothy\'s notice names him Daniel (Jessica) Rosenberg. Baruch\'s 2021 list names him Daniel Scott Rosenberg. Children Aria Honey Rosenberg and Asher Levi Rosenberg.', sources: ['St. Louis Jewish Light', 'Baruch Greenwald family list, 2021'] },
  jessica_rosenberg: { name: 'Jessica Honey Rosenberg', initials: 'JR', rel: 'RELATIVE', branch: 'greenwald', gender: 'F', notes: 'Wife of Daniel Scott Rosenberg and mother of Aria Honey Rosenberg and Asher Levi Rosenberg.', sources: ['Baruch Greenwald family list, 2021'] },
  matthew_levison: { name: 'Matthew Levison', initials: 'ML', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', notes: 'Son of Marty and Marilyn Levison. Dorothy\'s notice names him Matthew (April) Levison. No dates were given. President, Delmar Mortgage, St. Louis, MO. No birth date is recorded here.', sources: ['LinkedIn'] },
  april_levison: { name: 'April Levison', initials: 'AL', rel: 'RELATIVE', branch: 'greenwald', gender: 'F', notes: 'Wife of Matthew Levison. No dates were given.' },
  michelle_rosch: { name: 'Michelle (Levison) Rosch', initials: 'MR', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Daughter of Marty and Marilyn Levison. Dorothy\'s notice names her Michelle (Mike) Rosch. No dates were given.' },
  mike_rosch: { name: 'Mike Rosch', initials: 'MR', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Michelle Rosch. No dates were given.' },
  henry_levison: { name: 'Henry Levison', initials: 'HL', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', notes: 'Son of Marty and Marilyn Levison. Dorothy\'s notice names him Henry (Jamie) Levison. No dates were given. EVP and Loan Officer, Delmar Mortgage, Chesterfield, MO. Education: Indiana University. No birth date is recorded here.', sources: ['LinkedIn', '2008 Greenwald/Steinberg family roots-trip list'] },
  jamie_levison: { name: 'Jamie Levison', initials: 'JL', rel: 'RELATIVE', branch: 'greenwald', gender: 'F', notes: 'Wife of Henry Levison. No dates were given.' },
  barry_kling: { name: 'Barry Warren Kling', initials: 'BK', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Son of Marion and Norman Kling. Marian\'s 2021 notice names him Barry (Lynne). First wife Barbara Walts, mother of Rebecca Ellen (Kling) Kling-Shmukler and Sara Ann Kling. Second wife Lynne Kottmeier.', sources: ['Berger Memorial Chapel', 'Baruch Greenwald family list, 2021'] },
  lynne_kling: { name: 'Lynne (Kottmeier) Kling', initials: 'LK', rel: 'RELATIVE', branch: 'greenwald', gender: 'F', notes: 'Second wife of Barry Warren Kling. Maiden name Kottmeier. Baruch\'s 2021 list names her Lynne Kottmeier.', sources: ['Baruch Greenwald family list, 2021'] },
  susan_reardon: { name: 'Susan (Kling) Reardon', initials: 'SR', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Daughter of Marion and Norman Kling. Marian\'s 2021 notice names her Susan Reardon (Kevin). Husband Kevin Michael Reardon. Sons Adam Paul Reardon and Jason Samuel Reardon. The 2008 Greenwald/Steinberg family roots-trip list names the U.S. Chamber of Commerce.', sources: ['Berger Memorial Chapel', 'Baruch Greenwald family list, 2021', '2008 Greenwald/Steinberg family roots-trip list'] },
  kevin_reardon: { name: 'Kevin Michael Reardon', initials: 'KR', rel: 'RELATIVE', branch: 'greenwald', gender: 'M', notes: 'Husband of Susan Kling Reardon and father of Adam Paul Reardon and Jason Samuel Reardon.', sources: ['Baruch Greenwald family list, 2021'] },
  ruth_kling: { name: 'Ruth Sharon Kling', initials: 'RK', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Daughter of Marion and Norman Kling. Baruch\'s 2021 list names her Ruth Sharon Kling.', sources: ['Baruch Greenwald family list, 2021'] },
  sue_cahners: { name: 'Sue (Schwartz) Cahners', initials: 'SC', rel: 'RELATIVE', branch: 'cohens', gender: 'F', died: 'May 17, 2024', notes: 'Wife of Walter Cahners and mother of Amy and Catherine. Died May 17, 2024, age 99.', sources: ['Brezniak Funeral Directors'], links: [{ label: 'Obituary: Sue S. Cahners (Brezniak Funeral Directors)', url: 'https://brezniakfuneraldirectors.com/obituary-archive/sue-s-cahners/' }] },
  amy_cahners: { name: 'Amy Cahners', initials: 'AC', rel: '2ND COUSIN ONCE REMOVED', branch: 'cohens', gender: 'F', notes: 'Daughter of Walter and Sue Cahners. Mother of Nicole and Rachel. Sue\'s 2024 notice names granddaughters Nicole Hunter Schwab and Rachel Hunter-Goldman. No dates were given.' },
  catherine_cahners: { name: 'Catherine Cahners', initials: 'CC', rel: '2ND COUSIN ONCE REMOVED', branch: 'cohens', gender: 'F', notes: 'Daughter of Walter and Sue Cahners. Married Dr. Andrew Gillies. Mother of Samantha and Kimberly Gillies. No dates were given.' },
  andrew_gillies: { name: 'Andrew Gillies', initials: 'AG', rel: 'RELATIVE', branch: 'cohens', gender: 'M', notes: 'Dr. Andrew Gillies. Husband of Catherine Cahners and father of Samantha and Kimberly. No dates were given.' },
  nicole_hunter: { name: 'Nicole Hunter', initials: 'NH', rel: '3RD COUSIN', branch: 'cohens', gender: 'F', notes: 'Daughter of Amy Cahners. Sue Cahners\'s 2024 notice names her Nicole Hunter Schwab, married to Michael. No dates were given.' },
  rachel_hunter: { name: 'Rachel Hunter', initials: 'RH', rel: '3RD COUSIN', branch: 'cohens', gender: 'F', notes: 'Daughter of Amy Cahners. Sue Cahners\'s 2024 notice names her Rachel Hunter-Goldman, married to Julius. No dates were given.' },
  samantha_gillies: { name: 'Samantha Gillies', initials: 'SG', rel: '3RD COUSIN', branch: 'cohens', gender: 'F', notes: 'Daughter of Catherine Cahners and Andrew Gillies. No dates were given.' },
  kimberly_gillies: { name: 'Kimberly Gillies', initials: 'KG', rel: '3RD COUSIN', branch: 'cohens', gender: 'F', notes: 'Daughter of Catherine Cahners and Andrew Gillies. No dates were given.' },
  helene_cahners: { name: 'Helene (Rabb) Cahners', initials: 'HC', rel: 'RELATIVE', branch: 'cohens', gender: 'F', died: 'Nov 3, 2012', notes: 'Helene Rabb Cahners-Kaplan. Wife of Norman Cahners and later of George I. Kaplan. Mother of Robert, Nancy, and the late Andrew Cahners. Died November 3, 2012, age 92. Her notice names grandchildren Jared, Kimberly, Phillip, Rachel, Daniel, Lauren, Benjamin, Nathaniel, Sarah, Elizabeth, Alec, Ted, Emily, and Benjamin. Pamela Cahners\'s 2013 notice names Jared and Kimberly as Robert and Pamela\'s children, so those two are in the tree. The notice does not say which child is the parent of the other grandchildren, so they are not separate people here.', sources: ['Levine Chapels'], links: [{ label: 'Obituary: Helene Rabb Cahners-Kaplan (Dignity Memorial, 2012)', url: 'https://www.dignitymemorial.com/obituaries/brookline-ma/helene-cahners-kaplan-5297407' }] },
  robert_cahners: { name: 'Robert M. Cahners', initials: 'RC', rel: '2ND COUSIN ONCE REMOVED', branch: 'cohens', gender: 'M', notes: 'Son of Norman and Helene Cahners. Helene\'s notice names him Robert M. Cahners and his wife Pamela, of Naples, Florida. Find a Grave lists his middle name as Merill. Pamela\'s 2013 notice names their children Jared and Kimberly. No dates were given. Source: https://www.findagrave.com/memorial/50225333/norman_lee-cahners', sources: ['Find a Grave', 'Levine Chapels'], links: [{ label: 'Find a Grave: Norman Lee Cahners', url: 'https://www.findagrave.com/memorial/50225333/norman_lee-cahners' }, { label: 'Obituary of mother Helene Rabb Cahners-Kaplan (Dignity Memorial, 2012)', url: 'https://www.dignitymemorial.com/obituaries/brookline-ma/helene-cahners-kaplan-5297407' }] },
  pamela_cahners: { name: 'Pamela Jean Timson Cahners', initials: 'PC', rel: 'RELATIVE', branch: 'cohens', gender: 'F', died: 'Mar 26, 2013', notes: 'Pamela Jean Timson Cahners. Wife of Robert M. Cahners. Kennebunk High School class of 1962. Attended Colby College in Waterville, Maine. Married Robert Cahners in 1973. They raised two children, Jared and Kimberly. Died March 26, 2013. Source: https://www.alumniclass.com/kennebunk-high-school-rams-me/in-memory-view/?p=60409', sources: ['AlumniClass'], links: [{ label: 'Obituary: Pamela Jean Timson Cahners, Mar 26, 2013', url: 'https://www.alumniclass.com/kennebunk-high-school-rams-me/in-memory-view/?p=60409' }] },
  jared_cahners: { name: 'Jared Cahners', initials: 'JC', rel: '3RD COUSIN', branch: 'cohens', gender: 'M', notes: 'Son of Robert and Pamela Cahners, and grandson of Norman and Helene Cahners. Pamela\'s March 26, 2013 notice names Jared and Kimberly as their two children. Helene\'s November 2012 notice names Jared among the grandchildren. No dates were given. Source: https://www.alumniclass.com/kennebunk-high-school-rams-me/in-memory-view/?p=60409', sources: ['AlumniClass', 'Levine Chapels'], links: [{ label: 'Obituary of mother Pamela Jean Timson Cahners, Mar 26, 2013', url: 'https://www.alumniclass.com/kennebunk-high-school-rams-me/in-memory-view/?p=60409' }, { label: 'Obituary of grandmother Helene Rabb Cahners-Kaplan (Dignity Memorial, 2012)', url: 'https://www.dignitymemorial.com/obituaries/brookline-ma/helene-cahners-kaplan-5297407' }] },
  kimberly_cahners: { name: 'Kimberly Cahners', initials: 'KC', rel: '3RD COUSIN', branch: 'cohens', gender: 'F', notes: 'Daughter of Robert and Pamela Cahners, and granddaughter of Norman and Helene Cahners. Pamela\'s March 26, 2013 notice names Jared and Kimberly as their two children. Helene\'s November 2012 notice names Kimberly among the grandchildren. No dates were given. Source: https://www.alumniclass.com/kennebunk-high-school-rams-me/in-memory-view/?p=60409', sources: ['AlumniClass', 'Levine Chapels'], links: [{ label: 'Obituary of mother Pamela Jean Timson Cahners, Mar 26, 2013', url: 'https://www.alumniclass.com/kennebunk-high-school-rams-me/in-memory-view/?p=60409' }, { label: 'Obituary of grandmother Helene Rabb Cahners-Kaplan (Dignity Memorial, 2012)', url: 'https://www.dignitymemorial.com/obituaries/brookline-ma/helene-cahners-kaplan-5297407' }] },
  nancy_cahners: { name: 'Nancy L. Cahners', initials: 'NC', rel: '2ND COUSIN ONCE REMOVED', branch: 'cohens', gender: 'F', notes: 'Daughter of Norman and Helene Cahners. Helene\'s notice names her Nancy L. Cahners and her husband Arthur Hindman, of Brookline. No dates were given. Of Brookline, MA. Healthcare chaplain. Education: Harvard Medical School. No birth date is recorded here.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Nancy Cahners', url: 'https://www.linkedin.com/in/nancy-cahners-3727187/' }] },
  arthur_hindman: { name: 'Arthur Hindman', initials: 'AH', rel: 'RELATIVE', branch: 'cohens', gender: 'M', notes: 'Husband of Nancy Cahners. No dates were given. Of Chestnut Hill / Brookline area, MA. Principal at Sexton International in Boston, July 2010 to present. Previously EVP at Cambridge Viscosity, 2006 to 2010, and International Sales Manager / General Manager at Instron, 1979 to 1999. Education: Harvard Business School, 1997 to 1998. No birth date is recorded here.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Arthur Hindman', url: 'https://www.linkedin.com/in/arthur-hindman-685701/' }] },
  andrew_cahners: { name: 'Andrew P. Cahners', initials: 'AC', rel: '2ND COUSIN ONCE REMOVED', branch: 'cohens', gender: 'M', born: 'Mar 7, 1946, Massachusetts', died: 'Jan 13, 1981, West Roxbury, Massachusetts', notes: 'Andrew Philip Cahners. Son of Norman Lee Cahners and Helene Rabb. Born March 7, 1946, in Massachusetts. Died January 13, 1981, in West Roxbury, Massachusetts. Buried at Adath Jeshurun Cemetery, West Roxbury. Married Elsie Wright on October 9, 1969, in Concord, Massachusetts. Helene\'s November 2012 notice names the late Andrew P. Cahners. Source: https://www.findagrave.com/memorial/50284536/andrew_philip-cahners', sources: ['Find a Grave', 'Levine Chapels'], links: [{ label: 'Find a Grave: Andrew Philip Cahners', url: 'https://www.findagrave.com/memorial/50284536/andrew_philip-cahners' }] },
  elsie_wright_cahners: { name: 'Elsie (Wright) Cahners', initials: 'EC', rel: 'RELATIVE', branch: 'cohens', gender: 'F', notes: 'Maiden name Wright. Wife of Andrew Philip Cahners. Find a Grave memorial 50284536 says Andrew married Elsie Wright on October 9, 1969, in Concord, Massachusetts. No dates were given. Source: https://www.findagrave.com/memorial/50284536/andrew_philip-cahners', sources: ['Find a Grave'], links: [{ label: 'Find a Grave: Andrew Philip Cahners', url: 'https://www.findagrave.com/memorial/50284536/andrew_philip-cahners' }] },
  louise_harpel: { name: 'Louise Harpel', initials: 'LH', rel: 'RELATIVE', branch: 'cohens', gender: 'F', notes: 'Wife of Peter Cahners Harpel and mother of John, Robert, and Elizabeth. No dates were given.' },
  john_harpel: { name: 'John G. Harpel', initials: 'JH', rel: '3RD COUSIN', branch: 'cohens', gender: 'M', notes: 'Dr. John G. Harpel. Son of Peter and Louise Harpel. The 2005 memorial says John was following his father in hematology at Cornell. No dates were given.', sources: ['Transactions of the American Clinical and Climatological Association'], links: [{ label: 'Physician profile: John G. Harpel (U.S. News)', url: 'https://health.usnews.com/doctors/john-harpel-62906' }] },
  robert_harpel: { name: 'Robert Harpel', initials: 'RH', rel: '3RD COUSIN', branch: 'cohens', gender: 'M', notes: 'Son of Peter and Louise Harpel. No dates were given.' },
  elizabeth_harpel: { name: 'Elizabeth Harpel', initials: 'EH', rel: '3RD COUSIN', branch: 'cohens', gender: 'F', notes: 'Daughter of Peter and Louise Harpel. No dates were given.' },
  gladys_kapstein: { name: 'Gladys (Chernack) Kapstein', initials: 'GK', rel: 'RELATIVE', branch: 'kapstein', gender: 'F', died: 'Jun 22, 1993, Providence, Rhode Island', notes: 'Wife of Sherwin Kapstein and mother of Jeremy, Deborah, and Daniel. Died June 22, 1993, age 74.', sources: ['Rhode Island Jewish Historical Association'], links: [{ label: 'Obituary: Gladys C. Kapstein, 1993 (Rhode Island Jewish Historical Association)', url: 'https://rijha.org/wp-content/uploads/Obituaries/K/Kapstein,%20Gladys%20C..pdf' }] },
  jeremy_kapstein: { name: 'Jeremy A. Kapstein', initials: 'JK', rel: '1ST COUSIN TWICE REMOVED', branch: 'kapstein', gender: 'M', notes: 'Son of Sherwin and Gladys Kapstein. Baseball player agent, former chief executive of the San Diego Padres, and senior advisor to the Boston Red Sox. No dates were given.', sources: ['Baseball-Reference'], links: [{ label: 'Jeremy Kapstein (Baseball-Reference Bullpen)', url: 'https://www.baseball-reference.com/bullpen/Jeremy_Kapstein' }] },
  deborah_bronitsky: { name: 'Deborah (Kapstein) Bronitsky', initials: 'DB', rel: '1ST COUSIN TWICE REMOVED', branch: 'kapstein', gender: 'F', born: 'Sep 16, 1946, Providence, Rhode Island', died: 'Nov 17, 2023', notes: 'Deborah Rose Bronitsky, nee Kapstein. Daughter of Sherwin and Gladys Kapstein. Married Leonard Bronitsky. Mother of Molly and Max. Died November 17, 2023.', sources: ['Sugarman Sinai Memorial Chapel'], links: [{ label: 'Obituary: Deborah Rose Bronitsky (Dignity Memorial, 2023)', url: 'https://www.dignitymemorial.com/obituaries/providence-ri/deborah-bronitsky-11542440' }] },
  leonard_bronitsky: { name: 'Leonard Bronitsky', initials: 'LB', rel: 'RELATIVE', branch: 'kapstein', gender: 'M', notes: 'Husband of Deborah Kapstein Bronitsky and father of Molly and Max. No dates were given.' },
  daniel_kapstein: { name: 'Daniel Kapstein', initials: 'DK', rel: '1ST COUSIN TWICE REMOVED', branch: 'kapstein', gender: 'M', notes: 'Son of Sherwin and Gladys Kapstein. Father of Zachary and Jacob. Deborah\'s 2023 notice names Daniel J. Kapstein and his sons Zachary and Jacob. No dates were given.' },
  molly_cote: { name: 'Molly (Bronitsky) Cote', initials: 'MC', rel: '2ND COUSIN ONCE REMOVED', branch: 'kapstein', gender: 'F', notes: 'Daughter of Deborah and Leonard Bronitsky. Sherwin\'s 2009 notice names her Molly Cote. Deborah\'s notice names her Molly Kapstein Cote. No dates were given.' },
  max_bronitsky: { name: 'Max Bronitsky', initials: 'MB', rel: '2ND COUSIN ONCE REMOVED', branch: 'kapstein', gender: 'M', notes: 'Son of Deborah and Leonard Bronitsky. Deborah\'s notice names him Max K. Bronitsky. No dates were given.' },
  zachary_kapstein: { name: 'Zachary Kapstein', initials: 'ZK', rel: '2ND COUSIN ONCE REMOVED', branch: 'kapstein', gender: 'M', notes: 'Son of Daniel Kapstein. No dates were given.' },
  jacob_kapstein: { name: 'Jacob Kapstein', initials: 'JK', rel: '2ND COUSIN ONCE REMOVED', branch: 'kapstein', gender: 'M', notes: 'Son of Daniel Kapstein. No dates were given.' },
  marci_nemhauser: { name: 'Marci (Berger) Nemhauser', initials: 'MN', rel: '1ST COUSIN ONCE REMOVED', branch: 'reeves', gender: 'F', notes: 'Daughter of Dorris and Edward Berger. Married Robert Nemhauser. Mother of Jennifer and Brian. No dates were given.' },
  robert_nemhauser: { name: 'Robert Nemhauser', initials: 'RN', rel: 'RELATIVE', branch: 'reeves', gender: 'M', notes: 'Husband of Marci Berger Nemhauser and father of Jennifer and Brian. No dates were given.' },
  pattie_berger: { name: 'Pattie Berger', initials: 'PB', rel: 'RELATIVE', branch: 'reeves', gender: 'F', notes: 'Wife of Stephen James Berger. Edward Berger\'s notice names her Patricia Russell Berger. Dorris\'s notice names her Pattie. No dates were given.' },
  berne_jackson: { name: 'Berne Jackson', initials: 'BJ', rel: 'RELATIVE', branch: 'reeves', gender: 'M', notes: 'Husband of Barbara Berger Jackson. No dates were given.' },
  jennifer_nemhauser: { name: 'Jennifer Nemhauser', initials: 'JN', rel: '2ND COUSIN', branch: 'reeves', gender: 'F', notes: 'Daughter of Marci and Robert Nemhauser. Dorris\'s notice names her Jennifer Nemhauser (Matt Offenbacher). No dates were given.' },
  matt_offenbacher: { name: 'Matt Offenbacher', initials: 'MO', rel: 'RELATIVE', branch: 'reeves', gender: 'M', notes: 'Husband of Jennifer Nemhauser. No dates were given.' },
  brian_nemhauser: { name: 'Brian Nemhauser', initials: 'BN', rel: '2ND COUSIN', branch: 'reeves', gender: 'M', notes: 'Son of Marci and Robert Nemhauser. Dorris\'s notice names him Brian Nemhauser (Rachel). No dates were given.' },
  rachel_nemhauser: { name: 'Rachel Nemhauser', initials: 'RN', rel: 'RELATIVE', branch: 'reeves', gender: 'F', notes: 'Wife of Brian Nemhauser. No dates were given.' },
  seth_berger: { name: 'Seth Berger', initials: 'SB', rel: '2ND COUSIN', branch: 'reeves', gender: 'M', notes: 'Son of Stephen Berger. Dorris\'s notice names him Seth Berger (Heather). No dates were given.' },
  heather_berger: { name: 'Heather Berger', initials: 'HB', rel: 'RELATIVE', branch: 'reeves', gender: 'F', notes: 'Wife of Seth Berger. No dates were given.' },
  jenessa_berger: { name: 'Jenessa Berger', initials: 'JB', rel: '2ND COUSIN', branch: 'reeves', gender: 'F', notes: 'Daughter of Stephen Berger. No dates were given.' },
  catherine_dale: { name: 'Catherine (Jackson) Dale', initials: 'CD', rel: '2ND COUSIN', branch: 'reeves', gender: 'F', notes: 'Daughter of Barbara and Berne Jackson. Dorris\'s notice names her Catherine Dale (Josh). Edward Berger\'s notice names her Catherine Jackson. No dates were given.' },
  josh_dale: { name: 'Josh Dale', initials: 'JD', rel: 'RELATIVE', branch: 'reeves', gender: 'M', notes: 'Husband of Catherine Dale. No dates were given.' },
  susan_barter: { name: 'Susan Barter', initials: 'SB', rel: 'RELATIVE', branch: 'hoffman', gender: 'F', notes: 'Wife of Mark Barter and mother of Garrett, Devra, and the late Mickey. Married in 1972. No birth date was given.' },
  linda_barter: { name: 'Linda Barter', initials: 'LB', rel: 'RELATIVE', branch: 'hoffman', gender: 'F', notes: 'Wife of Bruce Barter. Gerson Barter\'s 2012 notice names Bruce (Linda) Barter. No dates were given.' },
  sandy_barter: { name: 'Sandy Barter', initials: 'SB', rel: 'RELATIVE', branch: 'hoffman', gender: 'F', notes: 'Wife of Jeff Barter. Gerson Barter\'s 2012 notice names Jeff (Sandy) Barter. No dates were given.' },
  garrett_barter: { name: 'Garrett Barter', initials: 'GB', rel: '2ND COUSIN', branch: 'hoffman', gender: 'M', notes: 'Son of Mark and Susan Barter. Mark\'s 2026 notice names him Garrett (Elke) Barter. No dates were given. Of Denver, CO. Group Manager, Wind Energy Science, National Laboratory of the Rockies. Education: MIT. No birth date is recorded here.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Garrett Barter', url: 'https://www.linkedin.com/in/garrettbarter/' }] },
  elke_barter: { name: 'Elke Barter', initials: 'EB', rel: 'RELATIVE', branch: 'hoffman', gender: 'F', notes: 'Wife of Garrett Barter. No dates were given.' },
  devra_barter: { name: 'Devra Barter', initials: 'DB', rel: '2ND COUSIN', branch: 'hoffman', gender: 'F', notes: 'Daughter of Mark and Susan Barter. Mark\'s 2026 notice names her Devra (Justin Neustadter) Barter. No dates were given. Of Denver, CO. Public health professional at CSTE. Education: Harvard T.H. Chan School of Public Health. No birth date is recorded here.', sources: ['LinkedIn'], links: [{ label: 'LinkedIn: Devra Barter', url: 'https://www.linkedin.com/in/devra-barter-aab49b76/' }] },
  justin_neustadter: { name: 'Justin Neustadter', initials: 'JN', rel: 'RELATIVE', branch: 'hoffman', gender: 'M', notes: 'Husband of Devra Barter. No dates were given.' },
  mickey_barter: { name: 'Mickey Barter', initials: 'MB', rel: '2ND COUSIN', branch: 'hoffman', gender: 'M', died: 'Before Mar 3, 2026', notes: 'Son of Mark and Susan Barter. Mark\'s March 2026 notice says he was predeceased by a son, Mickey Barter. No death date was given.' },
  arthur_ojena: { name: 'Arthur Ojena', initials: 'AO', rel: 'RELATIVE', branch: 'bloom', gender: 'M', notes: 'Husband of Beth Gardenswartz Ojena. No dates were given.' },
  brenda_gard: { name: 'Brenda Gardenswartz', initials: 'BG', rel: 'RELATIVE', branch: 'bloom', gender: 'F', notes: 'Wife of Mark Gardenswartz. No dates were given.' },
  anath_gard: { name: 'Anath Gardenswartz', initials: 'AG', rel: 'RELATIVE', branch: 'bloom', gender: 'F', notes: 'Wife of Ian Gardenswartz, named in Rosyne\'s 2016 notice. Marsha Gardenswartz stays Ian\'s earlier wife. No dates were given.' },
  steve_ebstein: { name: 'Steve Ebstein', initials: 'SE', rel: 'RELATIVE', branch: 'bloom', gender: 'M', notes: 'Husband of Jill Gardenswartz Ebstein. No dates were given.' },
  shira_goodman: { name: 'Shira Goodman', initials: 'SG', rel: 'RELATIVE', branch: 'bloom', gender: 'F', notes: 'Wife of Rabbi Wes Gardenswartz. Rosyne\'s notice names him Wes (Shira Goodman) Gardenswartz. Wesley\'s Temple Emanuel profile names their children Nat, Davide, Sam, and Jordana. No dates were given.' },
  hillary_gardenswartz: { name: 'Hillary Gardenswartz', initials: 'HG', rel: '3RD COUSIN', branch: 'bloom', gender: 'F', notes: 'Daughter of Ian and Marsha Gardenswartz. Marsha\'s June 26, 2008 Intermountain Jewish News notice names Hillary Gardenswartz of New York. No dates were given. Source: https://www.ijn.com/marsha-gardenswartz/', sources: ['Intermountain Jewish News'], links: [{ label: 'Obituary of mother Marsha Gardenswartz, Intermountain Jewish News, Jun 26, 2008', url: 'https://www.ijn.com/marsha-gardenswartz/' }] },
  shana_jacobs: { name: 'Shana (Gardenswartz) Jacobs', initials: 'SJ', rel: '3RD COUSIN', branch: 'bloom', gender: 'F', notes: 'Daughter of Ian and Marsha Gardenswartz. Maiden name Gardenswartz. Spouse David Jacobs. Marsha\'s June 26, 2008 Intermountain Jewish News notice names Shana (David) Jacobs of Denver. No dates were given. Source: https://www.ijn.com/marsha-gardenswartz/', sources: ['Intermountain Jewish News'], links: [{ label: 'Obituary of mother Marsha Gardenswartz, Intermountain Jewish News, Jun 26, 2008', url: 'https://www.ijn.com/marsha-gardenswartz/' }] },
  david_jacobs: { name: 'David Jacobs', initials: 'DJ', rel: 'RELATIVE', branch: 'bloom', gender: 'M', notes: 'Spouse of Shana (Gardenswartz) Jacobs. Marsha Gardenswartz\'s June 26, 2008 notice prints "Shana (David) Jacobs of Denver". No dates were given. Source: https://www.ijn.com/marsha-gardenswartz/', sources: ['Intermountain Jewish News'], links: [{ label: 'Obituary of mother-in-law Marsha Gardenswartz, Intermountain Jewish News, Jun 26, 2008', url: 'https://www.ijn.com/marsha-gardenswartz/' }] },
  noah_gardenswartz: { name: 'Noah Gardenswartz', initials: 'NG', rel: '3RD COUSIN', branch: 'bloom', gender: 'M', notes: 'Son of Ian and Marsha Gardenswartz. Marsha\'s June 26, 2008 Intermountain Jewish News notice names Noah Gardenswartz of Atlanta, Georgia. A comedian. An April 30, 2026 Jewish Journal article says he hails from Denver, lives in Las Vegas, and named Rabbi Wes Gardenswartz as his uncle. The article says he lives with his wife and two children and does not name them, so they are not separate people here. No dates were given. Sources: https://www.ijn.com/marsha-gardenswartz/ and https://jewishjournal.org/2026/04/30/temple-emanuel-of-newtons-90th-anniversary-fete-is-headlined-by-a-gardenswartz-and-hes-not-the-rabbi/', sources: ['Intermountain Jewish News', 'Jewish Journal'], links: [{ label: 'Obituary of mother Marsha Gardenswartz, Intermountain Jewish News, Jun 26, 2008', url: 'https://www.ijn.com/marsha-gardenswartz/' }, { label: 'Temple Emanuel of Newton\'s 90th anniversary, Jewish Journal, Apr 30, 2026', url: 'https://jewishjournal.org/2026/04/30/temple-emanuel-of-newtons-90th-anniversary-fete-is-headlined-by-a-gardenswartz-and-hes-not-the-rabbi/' }] },
  nat_gardenswartz: { name: 'Nat Gardenswartz', initials: 'NG', rel: '3RD COUSIN', branch: 'bloom', gender: 'M', notes: 'Child of Wesley R. Gardenswartz and Shira Goodman. Wesley\'s Temple Emanuel profile names their children Nat, Davide, Sam, and Jordana. No dates were given. Source: https://www.templeemanuel.com/team/wesley-r-gardenswartz/', sources: ['Temple Emanuel of Newton'], links: [{ label: 'Profile of father Wesley R. Gardenswartz, Temple Emanuel of Newton', url: 'https://www.templeemanuel.com/team/wesley-r-gardenswartz/' }] },
  davide_gardenswartz: { name: 'Davide Gardenswartz', initials: 'DG', rel: '3RD COUSIN', branch: 'bloom', gender: 'M', notes: 'Child of Wesley R. Gardenswartz and Shira Goodman. Wesley\'s Temple Emanuel profile names their children Nat, Davide, Sam, and Jordana. No dates were given. Source: https://www.templeemanuel.com/team/wesley-r-gardenswartz/', sources: ['Temple Emanuel of Newton'], links: [{ label: 'Profile of father Wesley R. Gardenswartz, Temple Emanuel of Newton', url: 'https://www.templeemanuel.com/team/wesley-r-gardenswartz/' }] },
  sam_gardenswartz_jr: { name: 'Sam Gardenswartz', initials: 'SG', rel: '3RD COUSIN', branch: 'bloom', gender: 'M', notes: 'Child of Wesley R. Gardenswartz and Shira Goodman. Wesley\'s Temple Emanuel profile names their children Nat, Davide, Sam, and Jordana. He is not Sam B. Gardenswartz, Nathan Gardenswartz\'s father. No dates were given. Source: https://www.templeemanuel.com/team/wesley-r-gardenswartz/', sources: ['Temple Emanuel of Newton'], links: [{ label: 'Profile of father Wesley R. Gardenswartz, Temple Emanuel of Newton', url: 'https://www.templeemanuel.com/team/wesley-r-gardenswartz/' }] },
  jordana_gardenswartz: { name: 'Jordana Gardenswartz', initials: 'JG', rel: '3RD COUSIN', branch: 'bloom', gender: 'F', notes: 'Child of Wesley R. Gardenswartz and Shira Goodman. Wesley\'s Temple Emanuel profile names their children Nat, Davide, Sam, and Jordana. No dates were given. Source: https://www.templeemanuel.com/team/wesley-r-gardenswartz/', sources: ['Temple Emanuel of Newton'], links: [{ label: 'Profile of father Wesley R. Gardenswartz, Temple Emanuel of Newton', url: 'https://www.templeemanuel.com/team/wesley-r-gardenswartz/' }] },
  gene_bloom: { name: 'Gene Bloom', initials: 'GB', rel: 'RELATIVE', branch: 'tolarsky', gender: 'M', notes: 'Husband of Felicia Diamond Bloom. No dates were given.' },
  jane_diamond: { name: 'Jane Diamond', initials: 'JD', rel: 'RELATIVE', branch: 'tolarsky', gender: 'F', notes: 'Wife of Stephen H. Diamond and mother of Michael and Laurie. Bernard\'s 2009 notice names daughter-in-law Jane Diamond. No dates were given.' },
  michael_diamond: { name: 'Michael Diamond', initials: 'MD', rel: '3RD COUSIN', branch: 'tolarsky', gender: 'M', notes: 'Son of Stephen and Jane Diamond. No dates were given.' },
  laurie_diamond: { name: 'Laurie Diamond', initials: 'LD', rel: '3RD COUSIN', branch: 'tolarsky', gender: 'F', notes: 'Daughter of Stephen and Jane Diamond. No dates were given.' },

  // Steinberg, Rosen, Levison, Kling, and Sandweiss descendants added Dec 2026
  ray_appleman: { name: 'Ray Appleman', initials: 'RA', rel: '2ND GREAT-AUNT BY MARRIAGE', branch: 'greenwald', gender: 'F', born: '1901, Bilohorodka, Ukraine', died: '1958', notes: 'Wife of Samuel Greenwald and mother of Dorothy and Marion. Born in 1901 in Bilohorodka, Ukraine. Died in 1958. Samuel\'s 1959 notices call him the husband of the late Ray.', sources: ['Ivy Steinberg family chart, 2021'] },
  edna_wool: { name: 'Edna Wool', initials: 'EW', rel: '1ST COUSIN TWICE REMOVED\'S WIFE', branch: 'greenwald', gender: 'F', born: 'Dec 8, 1913, Kupel, Ukraine', died: 'Feb 28, 2002', notes: 'Wife of Meyer S. Steinberg and mother of David, Bernard, and Miriam Steinberg. Born December 8, 1913, in Kupel, Ukraine. Died February 28, 2002. WikiTree and Find a Grave give birth December 8, 1914. The tree keeps December 8, 1913, from Ivy Steinberg\'s 2021 chart.', sources: ['Ivy Steinberg family chart, 2021', 'WikiTree', 'Find a Grave'], links: [{ label: 'WikiTree: Edna (Wool) Steinberg', url: 'https://www.wikitree.com/wiki/Wool-222' }, { label: 'Find a Grave: Edna Wool Steinberg', url: 'https://www.findagrave.com/memorial/6232322/edna-wool-steinberg' }] },
  david_steinberg: { name: 'David Steinberg', initials: 'DS', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', born: 'Jul 18, 1942', notes: 'Son of Meyer S. Steinberg and Edna Wool. Wife Dale Katz. Children Marc and Reuven.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  dale_katz: { name: 'Dale Katz', initials: 'DK', rel: '2ND COUSIN ONCE REMOVED\'S WIFE', branch: 'greenwald', gender: 'F', born: 'May 26, 1944', notes: 'Wife of David Steinberg and mother of Marc and Reuven. Baruch\'s list names her Dale Katz Steinberg.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  marc_steinberg: { name: 'Marc Steinberg', initials: 'MS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', born: 'Jun 27, 1971', notes: 'Son of David Steinberg and Dale Katz. Wife Linda Hsu. Children Hannah and Elia.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  linda_hsu: { name: 'Linda Hsu', initials: 'LH', rel: '3RD COUSIN\'S WIFE', branch: 'greenwald', gender: 'F', born: 'Jul 26, 1968', notes: 'Wife of Marc Steinberg and mother of Hannah and Elia. Baruch\'s list names her Linda Hsu Steinberg.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  hannah_steinberg: { name: 'Hannah Steinberg', initials: 'HS', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', born: 'Oct 9, 2001', notes: 'Daughter of Marc Steinberg and Linda Hsu. Baruch\'s list spells the name Hanna.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  elia_steinberg: { name: 'Elia Steinberg', initials: 'ES', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', born: 'Jun 9, 2004', notes: 'Child of Marc Steinberg and Linda Hsu.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  reuven_steinberg: { name: 'Reuven Steinberg', initials: 'RS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', born: 'Nov 29, 1974', notes: 'Son of David Steinberg and Dale Katz.', sources: ['Ivy Steinberg family chart, 2021'] },
  bernie_steinberg: { name: 'Bernard (Bernie) Steinberg', initials: 'BS', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', born: 'Mar 10, 1945, St. Louis', died: 'Jan 14, 2024', notes: 'Son of Meyer S. Steinberg and Edna Wool. Wife Roslyn Snider. Children Adena Rachel and Avraham Simcha. Died January 14, 2024, age 78. Former longtime executive director of Harvard Hillel. The Berger Memorial Chapel notice names a granddaughter, Zoya. Whether Adena or Avi is Zoya\'s parent is still to be confirmed, so Zoya is not a separate person in the tree.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'Berger Memorial Chapel', 'Jewish Telegraphic Agency', 'The Harvard Crimson'], links: [{ label: 'Obituary: Bernard Steinberg (Dignity Memorial / Berger Memorial Chapel)', url: 'https://www.dignitymemorial.com/obituaries/st-louis-mo/bernard-steinberg-11630070' }, { label: 'Obituary: Bernie Steinberg, 78 (Jewish Telegraphic Agency)', url: 'https://www.jta.org/2024/01/16/obituaries/bernie-steinberg-78-a-harvard-hillel-director-who-promoted-pluralism-and-courted-controversy-to-the-end' }, { label: 'Obituary: Bernie Steinberg (The Harvard Crimson)', url: 'https://www.thecrimson.com/article/2024/2/7/bernie-steinberg-obituary/' }] },
  roslyn_snider: { name: 'Roslyn (Roselyn) Snider', initials: 'RS', rel: '2ND COUSIN ONCE REMOVED\'S WIFE', branch: 'greenwald', gender: 'F', born: 'Jul 19, 1945', notes: 'Wife of Bernard Steinberg and mother of Adena Rachel and Avraham Simcha. Baruch\'s list spells her Rosalyn Snider Steinberg.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  adena_steinberg: { name: 'Adena Rachel (Adina) Steinberg', initials: 'AS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', born: 'Jan 18, 1975, Jerusalem', notes: 'Daughter of Bernard Steinberg and Roslyn Snider. Born January 18, 1975, in Jerusalem. Clinical psychologist in Brooklyn, NY.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'Jewish Telegraphic Agency', 'Healthgrades'] },
  avi_steinberg: { name: 'Avraham Simcha (Avi) Steinberg', initials: 'AS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', born: 'Aug 25, 1979, Jerusalem', notes: 'Son of Bernard Steinberg and Roslyn Snider. Born August 25, 1979, in Jerusalem. Nonfiction lecturer at the University of Chicago.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'University of Chicago'], links: [{ label: 'University of Chicago Creative Writing: Avi Steinberg', url: 'https://creativewriting.uchicago.edu/people/avi-steinberg' }] },
  miriam_steinberg: { name: 'Miriam Steinberg', initials: 'MS', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', born: 'Apr 22, 1950, St. Louis', notes: 'Daughter of Meyer S. Steinberg and Edna Wool. Husband Ben Glovinsky. Children Maya and Marnie.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  ben_glovinsky: { name: 'Ben Glovinsky', initials: 'BG', rel: '2ND COUSIN ONCE REMOVED\'S HUSBAND', branch: 'greenwald', gender: 'M', born: 'Oct 28, 1942, St. Louis', notes: 'Husband of Miriam Steinberg and father of Maya and Marnie Glovinsky.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  maya_glovinsky: { name: 'Maya Glovinsky', initials: 'MG', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', born: 'Dec 29, 1979, Carmichael/Sacramento, CA', notes: 'Daughter of Miriam Steinberg and Ben Glovinsky. Husband Jeff Maley. Of Greater Sacramento / Roseville, CA. Assistant Store Leader at Crate and Barrel. Education: Mills College.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'LinkedIn'], links: [{ label: 'LinkedIn: Maya Glovinsky', url: 'https://www.linkedin.com/in/maya-glovinsky/' }] },
  jeff_maley: { name: 'Jeff (Geoffrey) Maley', initials: 'JM', rel: '3RD COUSIN\'S HUSBAND', branch: 'greenwald', gender: 'M', born: 'Jan 18, 1975, Red Bank, NJ', notes: 'Husband of Maya Glovinsky.', sources: ['Ivy Steinberg family chart, 2021'] },
  marnie_glovinsky: { name: 'Marnie Glovinsky', initials: 'MG', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', born: 'Nov 12, 1982, Carmichael/Sacramento, CA', notes: 'Daughter of Miriam Steinberg and Ben Glovinsky. Husband Jon Davis. Children Leo Davis and Julia Eden Davis. Baruch\'s list spells her Marni Glovinsky.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  jon_davis: { name: 'Jon Davis', initials: 'JD', rel: '3RD COUSIN\'S HUSBAND', branch: 'greenwald', gender: 'M', notes: 'Husband of Marnie Glovinsky and father of Leo Davis and Julia Eden Davis.', sources: ['Baruch Greenwald family list, 2021'] },
  leo_davis: { name: 'Leo Davis', initials: 'LD', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Son of Marnie Glovinsky and Jon Davis.', sources: ['Baruch Greenwald family list, 2021'] },
  julia_davis: { name: 'Julia Eden Davis', initials: 'JD', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Daughter of Marnie Glovinsky and Jon Davis.', sources: ['Baruch Greenwald family list, 2021'] },
  leah_duggan: { name: 'Leah Duggan', initials: 'LD', rel: '1ST COUSIN TWICE REMOVED\'S WIFE', branch: 'greenwald', gender: 'F', born: 'Nov 29, 1914, Texas', died: '1980', notes: 'Wife of Sol Steinberg and mother of Risa and Phillip. Also known as Lena Duggin. Born November 29, 1914, in Texas. Died in 1980.', sources: ['Ivy Steinberg family chart, 2021'] },
  risa_steinberg: { name: 'Risa (Steinberg) Fuhrman', initials: 'RF', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', born: 'Dec 11, 1942, Missouri', notes: 'Daughter of Sol Steinberg and Leah Duggan. Husband Stephen Fuhrman. Children Mark Charles and Amy Beth. Maiden name Steinberg. The 2008 Greenwald/Steinberg family roots-trip list names her Risa Fuhrman.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', '2008 Greenwald/Steinberg family roots-trip list'] },
  steve_fuhrman: { name: 'Stephen (Steve) Fuhrman', initials: 'SF', rel: '2ND COUSIN ONCE REMOVED\'S HUSBAND', branch: 'greenwald', gender: 'M', born: 'Jul 21, 1942', notes: 'Husband of Risa (Steinberg) Fuhrman and father of Mark Charles and Amy Beth Fuhrman.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  mark_fuhrman: { name: 'Mark Charles Fuhrman', initials: 'MF', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', born: 'Jan 15, 1969', notes: 'Son of Risa (Steinberg) Fuhrman and Stephen Fuhrman. Wife Laura Lee Julius. Children Trevor Alexander, Bennett Jacob, and Zachary Charles.', sources: ['Ivy Steinberg family chart, 2021'] },
  laura_julius: { name: 'Laura Lee Julius', initials: 'LJ', rel: '3RD COUSIN\'S WIFE', branch: 'greenwald', gender: 'F', born: 'Dec 6, 1967', notes: 'Wife of Mark Charles Fuhrman and mother of Trevor, Bennett, and Zachary Fuhrman.', sources: ['Ivy Steinberg family chart, 2021'] },
  trevor_fuhrman: { name: 'Trevor Alexander Fuhrman', initials: 'TF', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', born: 'Apr 9, 1995', notes: 'Son of Mark Charles Fuhrman and Laura Lee Julius.', sources: ['Ivy Steinberg family chart, 2021'] },
  bennett_fuhrman: { name: 'Bennett Jacob Fuhrman', initials: 'BF', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', born: 'Jan 30, 1998', notes: 'Son of Mark Charles Fuhrman and Laura Lee Julius.', sources: ['Ivy Steinberg family chart, 2021'] },
  zachary_fuhrman: { name: 'Zachary Charles Fuhrman', initials: 'ZF', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', born: 'Mar 13, 2001', notes: 'Son of Mark Charles Fuhrman and Laura Lee Julius. Of Chicago, IL. General Operations Manager at Turin Bicycle Chicago. Education: DePaul University, BA, 2019 to 2023; MEd, 2024.', sources: ['Ivy Steinberg family chart, 2021', 'LinkedIn'], links: [{ label: 'LinkedIn: Zachary Charles Fuhrman', url: 'https://www.linkedin.com/in/zacharycfuhrman/' }] },
  amy_fuhrman: { name: 'Amy Beth Fuhrman', initials: 'AF', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', born: 'May 7, 1971', notes: 'Daughter of Risa (Steinberg) Fuhrman and Stephen Fuhrman. Husband Louis Anthony Zucaro. Son Lorenzo Zucaro.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  louis_zucaro: { name: 'Louis Anthony Zucaro', initials: 'LZ', rel: '3RD COUSIN\'S HUSBAND', branch: 'greenwald', gender: 'M', notes: 'Husband of Amy Beth Fuhrman and father of Lorenzo Zucaro.', sources: ['Ivy Steinberg family chart, 2021'] },
  lorenzo_zucaro: { name: 'Lorenzo Zucaro', initials: 'LZ', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Son of Amy Beth Fuhrman and Louis Anthony Zucaro.', sources: ['Ivy Steinberg family chart, 2021'] },
  phillip_steinberg: { name: 'Phillip Nathan Steinberg', initials: 'PS', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', born: 'Mar 1, 1947, St. Louis', notes: 'Son of Sol Steinberg and Leah Duggan. Wife Donna Jean Moody. Children Ivy Rachel, Lena Joy, and Tara Elizabeth.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  donna_moody: { name: 'Donna Jean Moody', initials: 'DM', rel: '2ND COUSIN ONCE REMOVED\'S WIFE', branch: 'greenwald', gender: 'F', born: 'Sep 13, 1954, St. Louis', notes: 'Wife of Phillip Nathan Steinberg and mother of Ivy, Lena, and Tara Steinberg.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  ivy_steinberg: { name: 'Ivy Rachel Steinberg', initials: 'IS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', born: 'Jan 7, 1980, St. Louis', notes: 'Daughter of Phillip Nathan Steinberg and Donna Jean Moody. Husband Jamin Bogi. She drew the 2021 Descendants of Boruch Greenwald chart. Of Pittsburgh, PA. Data & Client Support Specialist at MedCom Solutions. Education: Central Methodist University (MO), BA Theater & Music, 1998 to 2002.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'LinkedIn'], links: [{ label: 'LinkedIn: Ivy Rachel Steinberg', url: 'https://www.linkedin.com/in/ivy-steinberg-bb017059/' }] },
  jamin_bogi: { name: 'Jamin Bogi', initials: 'JB', rel: '3RD COUSIN\'S HUSBAND', branch: 'greenwald', gender: 'M', born: 'Jul 29, 1976, Greensburg, PA', notes: 'Husband of Ivy Rachel Steinberg.', sources: ['Ivy Steinberg family chart, 2021'] },
  lena_steinberg: { name: 'Lena Joy Steinberg', initials: 'LS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', born: 'Jan 20, 1985, Chicago', notes: 'Daughter of Phillip Nathan Steinberg and Donna Jean Moody.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  tara_steinberg: { name: 'Tara Elizabeth Steinberg', initials: 'TS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', born: 'Jun 15, 1987, Chicago', notes: 'Daughter of Phillip Nathan Steinberg and Donna Jean Moody. Actor in Brooklyn, NY. Of New York City Metro Area. Manager of Individual Giving & Donor Communications at Services for the UnderServed. Principal at Tara Steinberg Communications. Education: Rockford University, BA, 2005 to 2009.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'LinkedIn'], links: [{ label: 'LinkedIn: Tara Elizabeth Steinberg', url: 'https://www.linkedin.com/in/tara-steinberg/' }] },
  irvin_rosen: { name: 'Irvin Rosen', initials: 'IR', rel: '1ST COUSIN TWICE REMOVED\'S HUSBAND', branch: 'greenwald', gender: 'M', born: 'Jul 6, 1914', died: '2004', notes: 'Husband of Esther (Steinberg) Rosen and father of Anne and Miriam Rosen. Born July 6, 1914. Died in 2004.', sources: ['Ivy Steinberg family chart, 2021'] },
  anne_rosen: { name: 'Anne Rosen', initials: 'AR', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', born: 'Apr 1, 1943', notes: 'Daughter of Esther and Irvin Rosen. Husbands Stanley Freedman and Dick Joseph. Daughter Elana Freedman with Stanley Freedman. Baruch\'s list spells her Ann Rosen.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  stanley_freedman: { name: 'Stanley Freedman', initials: 'SF', rel: '2ND COUSIN ONCE REMOVED\'S HUSBAND', branch: 'greenwald', gender: 'M', born: 'Oct 16, 1938', died: '1974', notes: 'Husband of Anne Rosen and father of Elana Freedman. Born October 16, 1938. Died in 1974.', sources: ['Ivy Steinberg family chart, 2021'] },
  dick_joseph: { name: 'Dick Joseph', initials: 'DJ', rel: '2ND COUSIN ONCE REMOVED\'S HUSBAND', branch: 'greenwald', gender: 'M', born: 'Jan 2, 1937', notes: 'Husband of Anne Rosen.', sources: ['Ivy Steinberg family chart, 2021'] },
  elana_freedman: { name: 'Elana Freedman', initials: 'EF', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', born: 'Jul 22, 1973', notes: 'Daughter of Anne Rosen and Stanley Freedman. Husband Andy Margolis. Baruch\'s list spells her Ilana Friedman. LinkedIn lists her as Elana Margolis. Of Northbrook, IL. VP of Outreach and Community Engagement at Plena Mind Center.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'LinkedIn'], links: [{ label: 'LinkedIn: Elana Margolis', url: 'https://www.linkedin.com/in/elanamargolis/' }] },
  andy_margolis: { name: 'Andy Margolis', initials: 'AM', rel: '3RD COUSIN\'S HUSBAND', branch: 'greenwald', gender: 'M', born: 'May 29, 1970', notes: 'Husband of Elana Freedman. Draper and Kramer, Northbrook, IL.', sources: ['Ivy Steinberg family chart, 2021', 'LinkedIn', 'Draper and Kramer'], links: [{ label: 'LinkedIn: Andy Margolis', url: 'https://www.linkedin.com/in/andymargolis' }, { label: 'Draper and Kramer: Andy Margolis', url: 'https://draperandkramer.com/commercial-mortgage-production/andy-margolis/' }] },
  mimi_rosen: { name: 'Miriam (Mimi) Rosen', initials: 'MR', rel: '2ND COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', born: 'Mar 23, 1948', notes: 'Daughter of Esther and Irvin Rosen. Husband Robert Cohan. Daughter Lisa Cohan.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  robert_cohan: { name: 'Robert Cohan', initials: 'RC', rel: '2ND COUSIN ONCE REMOVED\'S HUSBAND', branch: 'greenwald', gender: 'M', born: 'May 25, 1954', notes: 'Husband of Miriam Rosen and father of Lisa Cohan.', sources: ['Ivy Steinberg family chart, 2021'] },
  lisa_cohan: { name: 'Lisa Cohan', initials: 'LC', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', born: 'Dec 13, 1979', notes: 'Daughter of Miriam Rosen and Robert Cohan.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  christina_usher: { name: 'Christina Usher', initials: 'CU', rel: '2ND COUSIN ONCE REMOVED\'S WIFE', branch: 'greenwald', gender: 'F', notes: 'Mother of Mariah, Samantha, and Lila Levison with Mark Howard Levison. Cheryl Levison stays Mark\'s wife.', sources: ['Baruch Greenwald family list, 2021'] },
  shaya_reichler: { name: 'Shaya Reichler', initials: 'SR', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Son of Rivkah (Rosenberg) Reichler and Yehudah Reichler. Dorothy Levison\'s 2016 notice spells the name Shayah.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  aria_rosenberg: { name: 'Aria Honey Rosenberg', initials: 'AR', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'F', notes: 'Daughter of Daniel Scott Rosenberg and Jessica Honey Rosenberg.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  asher_rosenberg: { name: 'Asher Levi Rosenberg', initials: 'AR', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Son of Daniel Scott Rosenberg and Jessica Honey Rosenberg.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  barbara_walts: { name: 'Barbara Walts', initials: 'BW', rel: '2ND COUSIN ONCE REMOVED\'S WIFE', branch: 'greenwald', gender: 'F', notes: 'First wife of Barry Warren Kling and mother of Rebecca Ellen (Kling) Kling-Shmukler and Sara Ann Kling. Licensed clinical social worker in Columbia, MO. The NPI registry lists her former name as Barbara Kling.', sources: ['Baruch Greenwald family list, 2021', 'NPPES NPI Registry'] },
  rebecca_kling: { name: 'Rebecca Ellen (Kling) Kling-Shmukler', initials: 'RK', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Daughter of Barry Warren Kling and Barbara Walts. Maiden name Kling. The 2008 Greenwald/Steinberg family roots-trip list names her Rebecca Ellen Kling-Shmukler.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', '2008 Greenwald/Steinberg family roots-trip list'] },
  sara_kling: { name: 'Sara Ann Kling', initials: 'SK', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Daughter of Barry Warren Kling and Barbara Walts.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  adam_reardon: { name: 'Adam Paul Reardon', initials: 'AR', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', notes: 'Son of Susan (Kling) Reardon and Kevin Michael Reardon. Wife Michelle LaCaria Reardon. Son Trevor James Reardon.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  michelle_reardon: { name: 'Michelle LaCaria Reardon', initials: 'MR', rel: '3RD COUSIN\'S WIFE', branch: 'greenwald', gender: 'F', notes: 'Wife of Adam Paul Reardon and mother of Trevor James Reardon.', sources: ['Baruch Greenwald family list, 2021'] },
  trevor_reardon: { name: 'Trevor James Reardon', initials: 'TR', rel: '3RD COUSIN ONCE REMOVED', branch: 'greenwald', gender: 'M', notes: 'Son of Adam Paul Reardon and Michelle LaCaria Reardon.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  jason_reardon: { name: 'Jason Samuel Reardon', initials: 'JR', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', notes: 'Son of Susan (Kling) Reardon and Kevin Michael Reardon.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  robert_hutkins: { name: 'Robert (Bob) Hutkins', initials: 'RH', rel: '2ND COUSIN ONCE REMOVED\'S HUSBAND', branch: 'greenwald', gender: 'M', notes: 'Husband of Charla Norlene (Sandweiss) Hutkins and father of Anna Beth and Jacob Harry Hutkins. Called Bob. Emeritus food science professor at the University of Nebraska-Lincoln. The 2008 Greenwald/Steinberg family roots-trip list names him Bob.', sources: ['Baruch Greenwald family list, 2021', 'University of Nebraska-Lincoln', '2008 Greenwald/Steinberg family roots-trip list'], links: [{ label: 'University of Nebraska-Lincoln: Dr. Robert Hutkins', url: 'https://foodscience.unl.edu/person/dr-robert-hutkins/' }] },
  anna_hutkins: { name: 'Anna Beth Hutkins', initials: 'AH', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Daughter of Charla Norlene (Sandweiss) Hutkins and Robert (Bob) Hutkins. Union Bank & Trust, Lincoln, NE. University of Nebraska-Lincoln.', sources: ['Baruch Greenwald family list, 2021', 'LinkedIn'], links: [{ label: 'LinkedIn: Anna Hutkins', url: 'https://www.linkedin.com/in/anna-hutkins-57053693' }] },
  jacob_hutkins: { name: 'Jacob Harry Hutkins', initials: 'JH', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', notes: 'Son of Charla Norlene (Sandweiss) Hutkins and Robert (Bob) Hutkins.', sources: ['Baruch Greenwald family list, 2021'] },
  john_riegerix: { name: 'John Riegerix', initials: 'JR', rel: '2ND COUSIN ONCE REMOVED\'S HUSBAND', branch: 'greenwald', gender: 'M', notes: 'Husband of Ellen Joy Sandweiss.', sources: ['Baruch Greenwald family list, 2021'] },
  lana_tuck: { name: 'Lana Blackburn (Tuck) Sandweiss', initials: 'LS', rel: '2ND COUSIN ONCE REMOVED\'S WIFE', branch: 'greenwald', gender: 'F', notes: 'Wife of David Lawrence Sandweiss and mother of Abbi and Carli Sandweiss. The earlier tree listed her as Lana Blackburn Tuck. The 2008 Greenwald/Steinberg family roots-trip list names her Lana Sandweiss.', sources: ['Ivy Steinberg family chart, 2021', '2008 Greenwald/Steinberg family roots-trip list'] },
  abbi_sandweiss: { name: 'Abbi Sandweiss', initials: 'AS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Daughter of David Lawrence Sandweiss and Lana Blackburn (Tuck) Sandweiss. Of Austin, TX. Director of School Partnerships at Toddle. Also Director of Sales & Business Development since May 2024. Education: University of Missouri-Columbia.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'LinkedIn'], links: [{ label: 'LinkedIn: Abbi Sandweiss', url: 'https://www.linkedin.com/in/abbi-sandweiss-99778a1a9/' }] },
  carli_sandweiss: { name: 'Carli Sandweiss', initials: 'CS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Daughter of David Lawrence Sandweiss and Lana Blackburn (Tuck) Sandweiss. Of Los Angeles, CA. Post Producer at Clockwork Post Production since March 2025.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'LinkedIn'], links: [{ label: 'LinkedIn: Carli Sandweiss', url: 'https://www.linkedin.com/in/csandweiss/' }] },
  dana_friedman: { name: 'Dana Friedman', initials: 'DF', rel: '2ND COUSIN ONCE REMOVED\'S WIFE', branch: 'greenwald', gender: 'F', notes: 'Wife of Barry Owen Sandweiss and mother of Ethan Mathew and Levi Alan Sandweiss.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021'] },
  ethan_sandweiss: { name: 'Ethan Mathew Sandweiss', initials: 'ES', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', notes: 'Son of Barry Owen Sandweiss and Dana Friedman. Public-radio journalist in Bloomington, IN. Senior News Multimedia Journalist at Indiana Public Media / WTIU / WFIU.', sources: ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'Indiana Public Media', 'LinkedIn'], links: [{ label: 'Indiana Public Media: Ethan Sandweiss', url: 'https://www.ipm.org/people/ethasand' }, { label: 'LinkedIn: Ethan Mathew Sandweiss', url: 'https://www.linkedin.com/in/ethan-sandweiss/' }] },
  levi_sandweiss: { name: 'Levi Alan Sandweiss', initials: 'LS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', notes: 'Son of Barry Owen Sandweiss and Dana Friedman.', sources: ['Ivy Steinberg family chart, 2021'] },
  wendy_roemer: { name: 'Wendy Roemer', initials: 'WR', rel: '2ND COUSIN ONCE REMOVED\'S WIFE', branch: 'greenwald', gender: 'F', notes: 'Wife of Brent Sandweiss and mother of Samuel Gene and Sophie Belle Sandweiss.', sources: ['Baruch Greenwald family list, 2021'] },
  samuel_sandweiss: { name: 'Samuel Gene Sandweiss', initials: 'SS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'M', notes: 'Son of Brent Sandweiss and Wendy Roemer.', sources: ['Baruch Greenwald family list, 2021'] },
  sophie_sandweiss: { name: 'Sophie Belle Sandweiss', initials: 'SS', rel: '3RD COUSIN', branch: 'greenwald', gender: 'F', notes: 'Daughter of Brent Sandweiss and Wendy Roemer.', sources: ['Baruch Greenwald family list, 2021'] },
};

// Links checked against Max's 23andMe tree screenshots (Oct 2026).
// [S1]..[S6] = the six screenshots, listed in docs/family-data-changes.md.
const COUPLES = [
  // Gen 0
  ['bradley', 'mother', ['max', 'oliver', 'grace']],
  // Gen 1
  ['stacey_gw', 'dan_gallagher', ['ruthie_gg', 'henry_gg']],
  ['joshua_gw', 'holly_gw', ['amelia_gw', 'lila_gw']],
  ['scott_gw', 'julie_gw', ['brandon_gw', 'carlyn_gw', 'isabella_gw']],
  ['hugh_h', null, ['emma_h', 'greta_h', 'isabella_h']], // [S3]
  ['eric_h', null, ['elana_h']], // [S3]
  // Gen 2
  ['gerald', 'gerrie', ['stacey_gw', 'joshua_gw', 'scott_gw', 'bradley']],
  ['murray', 'eleanor', ['mother', 'hugh_h']], // [S3]
  ['murray', null, ['eric_h']], // [S3] Eric's mother is unnamed. He hangs from Murray only.
  // Gen 3
  ['frank_gw', 'leah_w', ['suzanne_gw', 'gerald']], // [S5]
  ['frank_gw', 'bertha_ketay', ['baruch_gw2']], // [S5] Baruch's mother is Bertha Ketay, not Leah (half great-uncle)
  ['sidney_g', 'sarah_e', ['sally_gerstein', 'gerrie']], // [S2]
  ['hoffman_gf', 'hoffman_gm', ['herschel_h', 'unknown_brother1', 'unknown_brother2', 'unknown_brother3']],
  ['herschel_h', 'rose_t', ['murray', 'maxine_h']], // [S3] Maxine is confirmed by FamilySearch and the Brenner tree; the family site names only Murray
  ['charles_r', 'minnie_c', ['shirley_roberts', 'eleanor', 'norma_r', 'william_r', 'doris_r', 'ruth_robie', 'bruce_r', 'jane_r', 'martha_r', 'channing_r', 'andy_r']], // [S6][S1][S3][S2] Andy Reeves, also A.B. / A R
  // Gen 4
  ['boruch_gw', 'keila_f', ['samuel_gw', 'morris_gw', 'frank_gw', 'bertha_kutep', 'chaika_steinberg', 'bluma_gw']], // [S4][S5]
  ['gedalyah_w', 'sonya_k', ['bela_berdowski', 'chaika_goldberg', 'leah_w', 'esther_handsher', 'david_weinhaus']],
  ['esther_handsher', null, ['gary_handsher', 'sandra_handsher', 'david_handsher']],
  ['sam_gerstein', 'fanny_sol', ['sidney_g']], // Sam is named as the late Sam Gerstein in the Jan 5, 1958 engagement notice
  ['sol', 'fanny_sol', ['sidney_g']], // [S2] Sol is Sidney's stepfather; the parent link is unchanged
  ['joseph_e', 'fanny_e', ['sarah_e']], // [S2]
  ['sally_gerstein', 'marc_helfer', []],
  ['max_kapstein', 'rose_kapstein', ['harold_k', 'sophie_k', 'florence_r', 'edward_k', 'daniel_k', 'evelyn_k', 'milton_k', 'irving_k', 'sidney_k', 'dorothy_k', 'stevens_k', 'charles_r']], // [S2][S6]
  ['benjamin_t', 'esther_s', ['jennie_diamond', 'gussie_t', 'becky_t', 'harry_t', 'sam_t', 'minnie_t', 'rose_t', 'shirley_t']], // MyHeritage: five daughters are Jennie, Becky, Rose, Minnie, Shirley. Gussie, Harry and Sam stay from the earlier tree; a 1940 notice names Sam
  ['samuel_c', 'celia_c', ['james_c', 'sue_c', 'lee_c', 'bertha_c', 'ruth_c', 'minnie_c', 'cahners_u1']], // [S1][S3] Kitty is James's wife. cahners_u1 leads to Ruth Lauritzen
  ['cahners_u1', null, ['cahners_u2']],
  ['cahners_u2', null, ['nell_lauritzen']],
  ['will_bloom', 'shirley_t', ['marian_goldman', 'bernita_bloom', 'eve_bloom', 'esta_bloom', 'rosyne_g']],
  ['joseph_mortlie', 'sarah_shainkin', ['max_kapstein']],
  // Gen 5
  ['max_shamep', 's_shapira', ['boruch_gw']], // [S4]
  ['pinchas_f', null, ['keila_f', 'chaim_furer']], // [S4]
  ['chaim_tish', null, ['sonya_k']], // [S4][S5]
  ['israel_w', 'mamceia_r', ['gedalyah_w']], // [S5]
  ['tzvi_aryeh_e', null, ['joseph_e']],
  ['nissan_e', 'ada_e', ['fanny_e']],
  ['avraham_gerstein', null, ['sam_gerstein']],
  ['avraham_kraiselman', null, ['fanny_sol']],
  ['natan_shraga', null, ['hyman_kantor']],

  // === EXTENDED FAMILY CONNECTIONS ===

  // Boruch Greenwald's grandchildren and on [S4]
  ['samuel_gw', 'ray_appleman', ['dorothy_leitman', 'marian_king']],
  ['dorothy_leitman', 'jules_levison', ['mark_levison', 'marci_rosenberg', 'marty_levison']],
  ['mark_levison', 'christina_usher', ['mariah_levison', 'samantha_levison', 'lila_levison']],
  ['mark_levison', 'cheryl_levison', []],
  ['mariah_levison', 'kyle_onan', []],
  ['marci_rosenberg', 'david_rosenberg', ['rivkah_reichler', 'daniel_rosenberg']],
  ['rivkah_reichler', 'yehudah_reichler', ['shaya_reichler']],
  ['daniel_rosenberg', 'jessica_rosenberg', ['aria_rosenberg', 'asher_rosenberg']],
  ['marty_levison', 'marilyn_levison', ['matthew_levison', 'michelle_rosch', 'henry_levison']],
  ['matthew_levison', 'april_levison', []],
  ['michelle_rosch', 'mike_rosch', []],
  ['henry_levison', 'jamie_levison', []],
  ['marian_king', 'norman_kling', ['barry_kling', 'susan_reardon', 'ruth_kling']],
  ['barry_kling', 'barbara_walts', ['rebecca_kling', 'sara_kling']],
  ['barry_kling', 'lynne_kling', []],
  ['susan_reardon', 'kevin_reardon', ['adam_reardon', 'jason_reardon']],
  ['adam_reardon', 'michelle_reardon', ['trevor_reardon']],
  ['morris_gw', 'belle_erlich', ['kay_sandeles', 'betty_seigel']],
  ['kay_sandeles', 'jerry_sandweiss', ['charla_sandweiss', 'david_sandweiss', 'brent_sandweiss', 'ellen_sandweiss', 'barry_sandweiss']],
  ['charla_sandweiss', 'robert_hutkins', ['anna_hutkins', 'jacob_hutkins']],
  ['david_sandweiss', 'lana_tuck', ['abbi_sandweiss', 'carli_sandweiss']],
  ['brent_sandweiss', 'wendy_roemer', ['samuel_sandweiss', 'sophie_sandweiss']],
  ['ellen_sandweiss', 'john_riegerix', []],
  ['barry_sandweiss', 'dana_friedman', ['ethan_sandweiss', 'levi_sandweiss']],
  ['bertha_kutep', 'hyman_kantor', ['nathan_accident']],
  ['chaika_steinberg', 'abe_steinberg', ['meyer_gw', 'sid_steinberg', 'esther_rosen']],
  ['meyer_gw', 'edna_wool', ['david_steinberg', 'bernie_steinberg', 'miriam_steinberg']],
  ['david_steinberg', 'dale_katz', ['marc_steinberg', 'reuven_steinberg']],
  ['marc_steinberg', 'linda_hsu', ['hannah_steinberg', 'elia_steinberg']],
  ['bernie_steinberg', 'roslyn_snider', ['adena_steinberg', 'avi_steinberg']],
  ['miriam_steinberg', 'ben_glovinsky', ['maya_glovinsky', 'marnie_glovinsky']],
  ['maya_glovinsky', 'jeff_maley', []],
  ['marnie_glovinsky', 'jon_davis', ['leo_davis', 'julia_davis']],
  ['sid_steinberg', 'leah_duggan', ['risa_steinberg', 'phillip_steinberg']],
  ['risa_steinberg', 'steve_fuhrman', ['mark_fuhrman', 'amy_fuhrman']],
  ['mark_fuhrman', 'laura_julius', ['trevor_fuhrman', 'bennett_fuhrman', 'zachary_fuhrman']],
  ['amy_fuhrman', 'louis_zucaro', ['lorenzo_zucaro']],
  ['phillip_steinberg', 'donna_moody', ['ivy_steinberg', 'lena_steinberg', 'tara_steinberg']],
  ['ivy_steinberg', 'jamin_bogi', []],
  ['esther_rosen', 'irvin_rosen', ['anne_rosen', 'mimi_rosen']],
  ['anne_rosen', 'stanley_freedman', ['elana_freedman']],
  ['anne_rosen', 'dick_joseph', []],
  ['elana_freedman', 'andy_margolis', []],
  ['mimi_rosen', 'robert_cohan', ['lisa_cohan']],
  ['betty_seigel', 'donald_siegel', ['judith_siegel', 'connie_singer', 'bryan_seigel', 'lori_seigel']],
  ['judith_siegel', 'david_monasch', ['sara_monasch', 'elan_monasch']],
  ['sara_monasch', 'joel', []], // partners; they have never officially married
  ['elan_monasch', 'leah_mosenkis', ['yocheved_mosenkis', 'aviel_mosenkis', 'yonati_mosenkis', 'hananel_mosenkis']],
  ['connie_singer', 'richard_simon', ['eliana_simon', 'benjamin_simon']],
  ['eliana_simon', 'samuel_herman', []],

  // Baruch Greenwald (Frank's son) [S4][S5]
  ['baruch_gw2', 'ora_enosh', ['odea_gw', 'esther_gw2']],
  ['odea_gw', 'amichai_s', ['esther_shamep', 'tamar_shamep', 'haim_shamep']],
  ['tamar_shamep', 'roi_gorodesky', []],
  ['esther_gw2', 'avraham_st', ['tali_st', 'adi_st', 'shiri_st', 'matanya_st']],
  ['tali_st', 'yam_levene', ['naomi_levene']],
  ['adi_st', 'lavi_schwartzappel', ['amalya_schwartzappel']],

  // Suzanne Greenwald & Bruce Farkas [S5]
  ['suzanne_gw', 'bruce_farkas', ['david_farkas', 'alan_farkas', 'debbie_farkas']],
  ['suzanne_gw', 'leif_gw', []], // Leif is Suzanne's husband. Bruce stays the father of David, Alan, and Debra.
  ['david_farkas', 'mary_squires', ['jacob_farkas', 'shaina_ember']],
  ['alan_farkas', 'aimee_weitz', ['amanda_farkas', 'andrew_farkas']],
  ['alan_farkas', 'ariel_farkas', []], // Ariel is Alan's wife. Aimee stays the mother of Amanda and Andrew.
  ['debbie_farkas', 'mona_mcdonald', ['naomi_gw', 'jonah_gw']],

  // Kapstein [S2]
  ['harold_k', null, ['joan_kapstein']],
  ['stevens_k', 'gladys_kapstein', ['jeremy_kapstein', 'deborah_bronitsky', 'daniel_kapstein']],
  ['deborah_bronitsky', 'leonard_bronitsky', ['molly_cote', 'max_bronitsky']],
  ['daniel_kapstein', null, ['zachary_kapstein', 'jacob_kapstein']],

  // Reeves (Charles & Minnie's grandchildren) [S6][S1]
  ['norma_r', 'david_r', ['susan_baptista', 'michael_baptista']],
  ['susan_baptista', 'john_chapman', []],
  ['michael_baptista', 'jenny_rachlin', []],
  ['william_r', 'ann_r', ['ellen_reeves', 'caroline_r2', 'pamela_r']],
  ['doris_r', 'ellen_berger', ['marci_nemhauser', 'stephen_berger', 'barbara_berger']],
  ['marci_nemhauser', 'robert_nemhauser', ['jennifer_nemhauser', 'brian_nemhauser']],
  ['jennifer_nemhauser', 'matt_offenbacher', []],
  ['brian_nemhauser', 'rachel_nemhauser', []],
  ['stephen_berger', 'pattie_berger', ['seth_berger', 'jenessa_berger']],
  ['seth_berger', 'heather_berger', []],
  ['barbara_berger', 'berne_jackson', ['catherine_dale']],
  ['catherine_dale', 'josh_dale', []],
  ['ruth_robie', 'edward_p', ['jane_pasternak', 'kent_pasternak', 'scott_pasternak']],
  ['bruce_r', 'polly_reeves_wife', ['polly_reeves', 'charlie_reeves']],
  ['jane_r', 'thomas_boyer', ['kenneth_boyer']],
  ['martha_r', 'joseph_r', ['robert_reeves', 'michael_reeves']],
  ['andy_r', null, ['alex_reeves', 'catherine_reeves', 'john_reeves', 'e_reeves']],

  // Cahners descendants [S1][S3]
  ['james_c', 'kitty_c', ['norman_c', 'fulton_c', 'channing_c', 'walter_c']],
  ['norman_c', 'helene_cahners', ['robert_cahners', 'nancy_cahners', 'andrew_cahners']],
  ['robert_cahners', 'pamela_cahners', ['jared_cahners', 'kimberly_cahners']],
  ['andrew_cahners', 'elsie_wright_cahners', []],
  ['nancy_cahners', 'arthur_hindman', []],
  ['walter_c', 'sue_cahners', ['amy_cahners', 'catherine_cahners']],
  ['amy_cahners', null, ['nicole_hunter', 'rachel_hunter']],
  ['catherine_cahners', 'andrew_gillies', ['samantha_gillies', 'kimberly_gillies']],
  ['channing_c', 'hazel_c', ['peter_petach']],
  ['peter_petach', 'louise_harpel', ['john_harpel', 'robert_harpel', 'elizabeth_harpel']],
  ['bertha_c', 'winn_c', ['arthur_w', 'deidree_w', 'danny_w']],

  // Tolarsky descendants (not in the screenshots; unchanged)
  ['jennie_diamond', 'joseph_diamond', ['bernard_d', 'edward_diamond']],
  ['bernard_d', 'charlotte_diamond', ['felicia_diamond', 'steve_diamond']],
  ['felicia_diamond', 'gene_bloom', []],
  ['steve_diamond', 'jane_diamond', ['michael_diamond', 'laurie_diamond']],
  ['becky_t', 'harry_primock', ['paul_primock', 'marian_priver', 'lamont_f', 'yvonne_f']],
  ['marian_priver', 'bernie_f', []],
  ['minnie_t', 'ed_glickman', ['stanley_t']],

  // Bloom descendants. Broome Bloom was merged into Rosyne.
  ['bernita_bloom', 'bill_archibald', []],
  ['ian_gard', 'marsha_b', ['hillary_gardenswartz', 'shana_jacobs', 'noah_gardenswartz']],
  ['ian_gard', 'anath_gard', []],
  ['shana_jacobs', 'david_jacobs', []],
  ['beth_gard', 'arthur_ojena', []],
  ['mary_gard', 'brenda_gard', []],
  ['jill_gard', 'steve_ebstein', []],
  ['wesley_gard', 'shira_goodman', ['nat_gardenswartz', 'davide_gardenswartz', 'sam_gardenswartz_jr', 'jordana_gardenswartz']],

  // Hoffman extended [S3]
  ['unknown_brother2', null, ['holocaust1', 'holocaust2']],
  ['maxine_h', 'george_barber', ['bruce_barber', 'mark_hoffman', 'jeff_barber']],
  ['bruce_barber', 'linda_barter', []],
  ['mark_hoffman', 'susan_barter', ['garrett_barter', 'devra_barter', 'mickey_barter']],
  ['garrett_barter', 'elke_barter', []],
  ['devra_barter', 'justin_neustadter', []],
  ['jeff_barber', 'sandy_barter', []],
  ['david_weinhaus', 'faye_weinhaus', ['fred_weinhaus', 'harold_weinhaus', 'larry_weinhaus']],
  ['david_weinhaus', 'leonor_weinhaus', []],
  ['harold_weinhaus', 'margi_weinhaus', []],
  ['larry_weinhaus', 'carolyn_weinhaus', []],
  ['bela_berdowski', 'gesiel_berdowski', ['isaac_berdowski']],
  ['isaac_berdowski', 'rita_berdowski', ['max_berdowski', 'alan_berdowski', 'andy_berdowski']],
  ['max_berdowski', null, ['hannah_berdowski', 'noah_berdowski']],
  ['alan_berdowski', 'alane_berdowski', ['sarah_berdowski', 'ethan_berdowski']],
  ['andy_berdowski', 'joelle_berdowski', ['gary_berdowski', 'bailey_berdowski', 'ashley_berdowski']],

  // Tokarski ancestors and Szmul's children (MyHeritage family site)
  ['bendet_tok', 'raszka_tok', ['szmul_tok', 'leah_levinsky', 'eliasz_tok', 'ida_kroch', 'benjamin_t', 'jacob_jaffe', 'hyman_tok', 'chana_judes', 'yetta_bakst']],
  ['szmul_tok', 'frieda_tok', ['eliz_melnick', 'gittel_book', 'rose_reback', 'ida_richmond', 'charlie_tucker', 'sarah_grossman', 'ralph_tucker', 'rashke_tok']],

  // Shirley and Will's daughter, and her husband's parents
  ['rosyne_g', 'nathan_gardenswartz', ['lee_gard', 'beth_gard', 'mary_gard', 'ian_gard', 'jill_gard', 'wesley_gard']],
  ['sam_gardenswartz', 'sarah_leba', ['nathan_gardenswartz']],

];


const CLIPPINGS = [
  {
    "person_id": "benjamin_t",
    "name": "Benjamin Tokarsky",
    "publication": "The Denver Jewish News",
    "date": "1921-05-04",
    "text_excerpt": "Mr. and Mrs. Benjamin Tokarsky announce the engagement of their daughter, Shirley, to Mr. William Bloom. No date has been set for the wedding.",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1921-05-04/ed-1/"
  },
  {
    "person_id": "shirley_t",
    "name": "Shirley (Sarah) Irene Bloom",
    "publication": "The Denver Jewish News",
    "date": "1921-05-04",
    "text_excerpt": "Mr. and Mrs. Benjamin Tokarsky announce the engagement of their daughter, Shirley, to Mr. William Bloom. No date has been set for the wedding.",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1921-05-04/ed-1/"
  },
  {
    "person_id": "will_bloom",
    "name": "William (Will) Bloom",
    "publication": "The Denver Jewish News",
    "date": "1921-05-04",
    "text_excerpt": "Mr. and Mrs. Benjamin Tokarsky announce the engagement of their daughter, Shirley, to Mr. William Bloom. No date has been set for the wedding.",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1921-05-04/ed-1/"
  },
  {
    "person_id": "benjamin_t",
    "name": "Benjamin Tokarsky",
    "publication": "The Denver Jewish News",
    "date": "1922-02-15",
    "text_excerpt": "Mr. and Mrs. Benjamin Tokarsky announce the marriage of their daughter, Shirley, to Mr. Wm. Bloom.",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1922-02-15/ed-1/"
  },
  {
    "person_id": "shirley_t",
    "name": "Shirley (Sarah) Irene Bloom",
    "publication": "The Denver Jewish News",
    "date": "1922-02-15",
    "text_excerpt": "Mr. and Mrs. Benjamin Tokarsky announce the marriage of their daughter, Shirley, to Mr. Wm. Bloom.",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1922-02-15/ed-1/"
  },
  {
    "person_id": "minnie_t",
    "name": "Minnie (Tokarsky) Glickman",
    "publication": "The Denver Jewish News",
    "date": "1922-02-15",
    "text_excerpt": "Mr. and Mrs. Edward Glickman of Richmond Hill, Long Island, announce the birth of a baby daughter, February 3. Mrs. Glickman will be remembered as Miss Minnie Tokarsky of this city.",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1922-02-15/ed-1/"
  },
  {
    "person_id": "ed_glickman",
    "name": "Edward Glickman",
    "publication": "The Denver Jewish News",
    "date": "1922-02-15",
    "text_excerpt": "Mr. and Mrs. Edward Glickman of Richmond Hill, Long Island, announce the birth of a baby daughter, February 3. Mrs. Glickman will be remembered as Miss Minnie Tokarsky of this city.",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1922-02-15/ed-1/"
  },
  {
    "person_id": "benjamin_t",
    "name": "Benjamin Tokarsky",
    "publication": "Intermountain Jewish News",
    "date": "1926-04-15",
    "text_excerpt": "Mr. Benjamin Tokarsky is recovering nicely from a recent [illness].",
    "image_file": null,
    "source_url": null
  },
  {
    "person_id": "benjamin_t",
    "name": "Benjamin Tokarsky",
    "publication": "Intermountain Jewish News",
    "date": "1926-05-20",
    "text_excerpt": "Mr. Benjamin Tokarsky who has been ill at Beth Israel Hospital...",
    "image_file": null,
    "source_url": null
  },
  {
    "person_id": "esther_s",
    "name": "Esther (Silverman) Tokarsky",
    "publication": "Intermountain Jewish News",
    "date": "1940-04-19",
    "text_excerpt": "Mrs. Esther Tokarsky, for nearly forty years a resident of Denver, died Saturday at the age of 74. She was born in Russia, Poland. Surviving her are six children and two brothers, Meyer Silverman, New York, and Jacob Silverman, Denver.",
    "image_file": "clippings/esther-tokarsky-obit-ijn-1940-04-19-viewer.png",
    "source_url": null
  },
  {
    "person_id": "esther_s",
    "name": "Esther (Silverman) Tokarsky",
    "publication": "Intermountain Jewish News",
    "date": "1940-05-10",
    "text_excerpt": "NOTICE OF ADJUSTMENT DAY No. 65118, Estate of Esther Tokarsky, deceased. All persons having claims...",
    "image_file": null,
    "source_url": null
  },
  {
    "person_id": "esther_s",
    "name": "Esther (Silverman) Tokarsky",
    "publication": "Intermountain Jewish News",
    "date": "1940-10-04",
    "text_excerpt": "APRIL 19 Deaths: Mrs. Esther Tokarsky, 74; Mrs. Rose Lamont, 71; Mrs. Rebecca [Platt], 71.",
    "image_file": null,
    "source_url": null
  },
  {
    "person_id": "shirley_t",
    "name": "Shirley (Sarah) Irene Bloom",
    "publication": "The Denver Jewish News",
    "date": "1919-01-02",
    "text_excerpt": "Social News: Miss Shirley Tokarsky was hostess to the O.B.I. Girls...",
    "image_file": "clippings/shirley-tokarsky-engagement-kaplan-1919-01-02-denver-jewish-news-p3-screenshot.png",
    "source_url": "https://www.loc.gov/resource/sn91052360/1919-01-02/ed-1/"
  },
  {
    "person_id": "shirley_t",
    "name": "Shirley (Sarah) Irene Bloom",
    "publication": "The Denver Jewish News",
    "date": "1919-09-24",
    "text_excerpt": "The regular meeting of the O.B.I. girls was held at the home of Miss Shirley Tokarsky, Sunday afternoon. Plans for the...",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1919-09-24/ed-1/"
  },
  {
    "person_id": "shirley_t",
    "name": "Shirley (Sarah) Irene Bloom",
    "publication": "The Denver Jewish News",
    "date": "1919-11-05",
    "text_excerpt": "Those who participated [in the entertainment] were: the Misses Hattie Wolf, Eugenia Sobering, Shirley Tokarsky, Julia Lang, Sara Kruwitz...",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1919-11-05/ed-1/"
  },
  {
    "person_id": "shirley_t",
    "name": "Shirley (Sarah) Irene Bloom",
    "publication": "The Denver Jewish News",
    "date": "1920-02-18",
    "text_excerpt": "Miss Ernestine Alexander, president; Miss Fannie Goralnick, vice president; Miss Shirley Tokarsky, secretary...",
    "image_file": "clippings/mr-mrs-l-m-tokarsky-anniversary-harry-tokarsky-1920-02-18-denver-jewish-news-p6-screenshot.png",
    "source_url": "https://www.loc.gov/resource/sn91052360/1920-02-18/ed-1/"
  },
  {
    "person_id": "shirley_t",
    "name": "Shirley (Sarah) Irene Bloom",
    "publication": "The Denver Jewish News",
    "date": "1920-01-07",
    "text_excerpt": "...Fay Feurstein, Lena Rifkin, Anna Rifkin, Fanny Goralnick, Anna Geller, Ernestine Alexander, Shirley Tokarsky, Ethel Tonowsky...",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1920-01-07/ed-1/"
  },
  {
    "person_id": "rosyne_g",
    "name": "Rosyne Miriam (Bloom) Gardenswartz",
    "publication": "Intermountain Jewish News",
    "date": "1960-06-24",
    "text_excerpt": "[From the William Bloom obituary:] He [was] the husband of Shirley Bloom; father of Rosyne Gardenswartz, Bernita Archenhold and Esta Bloom, Denver; Evelyn...",
    "image_file": null,
    "source_url": null
  },
  {
    "person_id": "will_bloom",
    "name": "William (Will) Bloom",
    "publication": "Intermountain Jewish News",
    "date": "1960-06-24",
    "text_excerpt": "[William Bloom obituary notice:] husband of Shirley Bloom; father of Rosyne Gardenswartz, Bernita Archenhold and Esta Bloom, Denver; Evelyn...",
    "image_file": null,
    "source_url": null
  },
  {
    "person_id": "nathan_gardenswartz",
    "name": "Nathan W. Gardenswartz",
    "publication": "Intermountain Jewish News",
    "date": "1958-02-21",
    "text_excerpt": "...Beth Zandra Gardenswartz, daughter of Mr. and Mrs. Nathan W. Gardenswartz; Carol Jean Pomeranz, daughter of...",
    "image_file": null,
    "source_url": null
  },
  {
    "person_id": "murray",
    "name": "Murray Stanley Hoffman",
    "publication": "Intermountain Jewish News",
    "date": "2018-03-29",
    "text_excerpt": "Dr. Murray S. Hoffman, a longtime Denver cardiologist and former chief of cardiology at National Jewish Hospital, passed away peacefully on March 23, 2018, in Denver. He was born April 15, 1924, in Denver, earned his M.D. from the University of Colorado School of Medicine in 1947 (first in his class), trained at the Mayo Clinic, and later served as a professor of medicine and cardiology at CU. He is survived by his wife Eleanor Hoffman; children Rachel Hoffman (Brad) Greenwald of Denver, Dr. Eric (Jennifer) Hoffman, and Hugh (Diana) Hoffman; and grandchildren including Max, Grace and Oliver.",
    "image_file": null,
    "source_url": "https://www.ijn.com/dr-murray-hoffman/"
  },
  {
    "person_id": "kitty_c",
    "name": "Kitty Cahners",
    "publication": "Bangor newspaper (clipping in the Congregation Beth Israel / Documenting Maine Jewry collection), headlined 'Sarah Epstein Dies In Bangor'",
    "date": "1959-02-17",
    "text_excerpt": "Sarah Epstein Dies In Bangor. Mrs. Sarah Epstein, 88, widow of Herman Epstein, died Tuesday at the home of her son, Attorney Myer W. Epstein, 41 Fountain street, in Bangor. Mrs. Epstein had been a resident of this city for many years. Surviving, besides her son, are three daughters, Mrs. Samuel Kurson of Chestnut Hill, Mass., Mrs. James A. Cahners of Bangor and Mrs. Harry M. Feinberg of Chestnut Hill, Mass.; several grandchildren and great-grandchildren. Funeral services will be held at the Jewish chapel on Center street this afternoon at 3 o'clock. Memorial week will be observed at the home of Mr. and Mrs. James A. Cahners, 58 Broadway.",
    "image_file": "clippings/epstein-cahners-bangor-obituaries.jpg",
    "source_url": "https://web.archive.org/web/20190823091419/https://mainejews.org/photo.php?photoid=12476"
  },
  {
    "person_id": "james_c",
    "name": "James Cahners",
    "publication": "Bangor newspaper (same Congregation Beth Israel paste-up), headlined 'Former City Council Head Dead At 70'",
    "date": "1960-12-04",
    "text_excerpt": "Former City Council Head Dead At 70. Myer W. Epstein, 70, Bangor attorney and chairman of the Bangor City Council in 1917 and 1918, died at his 41 Fountain Street residence Sunday afternoon following a long illness. Born in Bangor, November 23, 1890, he was the son of Hyman and Sarah Epstein. Surviving are his wife, Isabelle H. (Charak) Epstein of Bangor; two daughters; three sisters, Marion Kurson of Chestnut Hill, Mass., Catherine L. Cahners of Bangor and Anna P. Finberg of Chestnut Hill, Mass.; and three grandchildren. Services will be at the United Hebrew Chapel, Center Street, Bangor, Tuesday morning at 11 o'clock.",
    "image_file": "clippings/epstein-cahners-bangor-obituaries.jpg",
    "source_url": "https://web.archive.org/web/20190823091419/https://mainejews.org/photo.php?photoid=12476"
  },
  {
    "person_id": "george_barber",
    "name": "Gerson Barter",
    "publication": "Intermountain Jewish News",
    "date": "2012-04-12",
    "text_excerpt": "Gerson Barter, 93, passed away March 26, 2012, in Denver. He was born Nov. 19, 1918, in Denver, to Sam and Mary Barter. He served in the U.S. Army as a dental technician in World War II, married Maxine Hoffman on January 23, 1945 (she died in September 1971), and with his father established Barter Machinery and Supply Co. He is survived by his sons Dr. Bruce, Dr. Mark and Dr. Jeff Barter, and was brother-in-law of Dr. Murray (Eleanor) Hoffman.",
    "image_file": null,
    "source_url": "https://www.ijn.com/gerson-barter/"
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1933-06-03",
    "text_excerpt": "Marriage licenses: Frank Greenwald, 1398 Burd; Leah Weinhaus, 4639A Page.",
    "image_file": "clippings/1933-06-03-marriage-licenses.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1933-06-03_85_271/page/n16"
  },
  {
    "person_id": "leah_w",
    "name": "Leah Weinhaus",
    "publication": "St. Louis Post-Dispatch",
    "date": "1933-06-03",
    "text_excerpt": "Marriage licenses: Frank Greenwald, 1398 Burd; Leah Weinhaus, 4639A Page.",
    "image_file": "clippings/1933-06-03-marriage-licenses.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1933-06-03_85_271/page/n16"
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1936-10-01",
    "text_excerpt": "GREENWALD, BEN-Wed., Sept. 30, 1936, dear father of Mrs. Ida Steinberg, Mrs. Bertha Kanter, Bluma, Samuel, Morris and Frank Greenwald. Funeral strictly private.",
    "image_file": "clippings/1936-10-01-ben-greenwald.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1936-10-01_89_26/page/n33"
  },
  {
    "person_id": "boruch_gw",
    "name": "Boruch Greenwald (Grinwald)",
    "publication": "St. Louis Post-Dispatch",
    "date": "1936-10-01",
    "text_excerpt": "GREENWALD, BEN-Wed., Sept. 30, 1936, dear father of Mrs. Ida Steinberg, Mrs. Bertha Kanter, Bluma, Samuel, Morris and Frank Greenwald. Funeral strictly private.",
    "image_file": "clippings/1936-10-01-ben-greenwald.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1936-10-01_89_26/page/n33"
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1939-03-09",
    "text_excerpt": "Births: Frank and Leah Greenwald, University City.",
    "image_file": "clippings/1939-03-09-birth-frank-leah.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1939-03-09_91_185/page/n38"
  },
  {
    "person_id": "leah_w",
    "name": "Leah Weinhaus",
    "publication": "St. Louis Post-Dispatch",
    "date": "1939-03-09",
    "text_excerpt": "Births: Frank and Leah Greenwald, University City.",
    "image_file": "clippings/1939-03-09-birth-frank-leah.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1939-03-09_91_185/page/n38"
  },
  {
    "person_id": "suzanne_gw",
    "name": "Suzanne Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1939-03-09",
    "text_excerpt": "Births: Frank and Leah Greenwald, University City.",
    "image_file": "clippings/1939-03-09-birth-frank-leah.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1939-03-09_91_185/page/n38"
  },
  {
    "person_id": "leah_w",
    "name": "Leah Weinhaus",
    "publication": "St. Louis Post-Dispatch",
    "date": "1949-04-20",
    "text_excerpt": "GREENWALD, LEAH, April 20, 1949, beloved wife of Frank Greenwald, dear mother of Gerald and Suzann Greenwald, sister of Mrs. Esther Handsher and Dave Weinhaus. Funeral from BERGER Memorial, McPherson at Walton, to Chesed Shel Emeth Cemetery.",
    "image_file": "clippings/1949-04-20-leah-greenwald.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1949-04-20_101_225/page/n32"
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1949-04-20",
    "text_excerpt": "GREENWALD, LEAH, April 20, 1949, beloved wife of Frank Greenwald, dear mother of Gerald and Suzann Greenwald, sister of Mrs. Esther Handsher and Dave Weinhaus. Funeral from BERGER Memorial, McPherson at Walton, to Chesed Shel Emeth Cemetery.",
    "image_file": "clippings/1949-04-20-leah-greenwald.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1949-04-20_101_225/page/n32"
  },
  {
    "person_id": "gerald",
    "name": "Gerald Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1949-04-20",
    "text_excerpt": "GREENWALD, LEAH, April 20, 1949, beloved wife of Frank Greenwald, dear mother of Gerald and Suzann Greenwald, sister of Mrs. Esther Handsher and Dave Weinhaus. Funeral from BERGER Memorial, McPherson at Walton, to Chesed Shel Emeth Cemetery.",
    "image_file": "clippings/1949-04-20-leah-greenwald.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1949-04-20_101_225/page/n32"
  },
  {
    "person_id": "gerald",
    "name": "Gerald Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1953-05-25",
    "text_excerpt": "Princeton Club Picks Scholarship Winners. Gerald Greenwald, son of Mr. and Mrs. Frank Greenwald, 7020 Amherst avenue, University City, University City High School, the Gale Johnston Eagle Scout scholarship of $700.",
    "image_file": "clippings/1953-05-25-princeton-scholarship.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1953-05-25_105_236/page/n24"
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1953-05-25",
    "text_excerpt": "Princeton Club Picks Scholarship Winners. Gerald Greenwald, son of Mr. and Mrs. Frank Greenwald, 7020 Amherst avenue, University City, University City High School, the Gale Johnston Eagle Scout scholarship of $700.",
    "image_file": "clippings/1953-05-25-princeton-scholarship.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1953-05-25_105_236/page/n24"
  },
  {
    "person_id": "gerald",
    "name": "Gerald Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1953-05-25",
    "text_excerpt": "Princeton University Scholarship Winners. Kneeling, front left: Gerald Greenwald, University City High School.",
    "image_file": "clippings/1953-05-25-princeton-winners.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1953-05-25_105_236/page/n36"
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1953-05-25",
    "text_excerpt": "Princeton University Scholarship Winners. Kneeling, front left: Gerald Greenwald, University City High School.",
    "image_file": "clippings/1953-05-25-princeton-winners.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1953-05-25_105_236/page/n36"
  },
  {
    "person_id": "gerald",
    "name": "Gerald Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-01-05",
    "text_excerpt": "Miss Glenda Gerstein to Be August Bride. Mr. and Mrs. Sidney Gerstein announced the engagement of their daughter, Miss Glenda Lee Gerstein, to Gerald Greenwald. He was graduated cum laude from Princeton University in 1957 and is in a graduate training program with the Ford Motor Co. in Detroit. He is the brother of Miss Suzann and Bruce Norman Greenwald.",
    "image_file": "clippings/1958-01-05-engagement.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-01-05_80_4/page/n74"
  },
  {
    "person_id": "gerrie",
    "name": "Glenda (Gigi) Gerstein",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-01-05",
    "text_excerpt": "Miss Glenda Gerstein to Be August Bride. Mr. and Mrs. Sidney Gerstein announced the engagement of their daughter, Miss Glenda Lee Gerstein, to Gerald Greenwald. He was graduated cum laude from Princeton University in 1957 and is in a graduate training program with the Ford Motor Co. in Detroit. He is the brother of Miss Suzann and Bruce Norman Greenwald.",
    "image_file": "clippings/1958-01-05-engagement.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-01-05_80_4/page/n74"
  },
  {
    "person_id": "gerald",
    "name": "Gerald Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-07-13",
    "text_excerpt": "Miss Gerstein Is Married at Noon Ceremony. The June 29 wedding of Miss Glenda Lee Gerstein, daughter of Mr. and Mrs. Sidney Gerstein, to Gerald Greenwald. Rabbi Ephraim Epstein performed the noon ceremony at the Chase Hotel.",
    "image_file": "clippings/1958-07-13-wedding.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-07-13_80_191/page/n87"
  },
  {
    "person_id": "gerrie",
    "name": "Glenda (Gigi) Gerstein",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-07-13",
    "text_excerpt": "Miss Gerstein Is Married at Noon Ceremony. The June 29 wedding of Miss Glenda Lee Gerstein, daughter of Mr. and Mrs. Sidney Gerstein, to Gerald Greenwald. Rabbi Ephraim Epstein performed the noon ceremony at the Chase Hotel.",
    "image_file": "clippings/1958-07-13-wedding.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-07-13_80_191/page/n87"
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1959-07-23",
    "text_excerpt": "Funeral to be tomorrow for Samuel Greenwald, an owner of Schaeffer Produce Co. In recent years he had been in partnership with his brother, Frank Greenwald.",
    "image_file": "clippings/1959-07-23-samuel-obituary.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1959-07-23_81_187/page/n18"
  },
  {
    "person_id": "samuel_gw",
    "name": "Samuel Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1959-07-23",
    "text_excerpt": "Funeral to be tomorrow for Samuel Greenwald, an owner of Schaeffer Produce Co. In recent years he had been in partnership with his brother, Frank Greenwald.",
    "image_file": "clippings/1959-07-23-samuel-obituary.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1959-07-23_81_187/page/n18"
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1959-07-23",
    "text_excerpt": "GREENWALD, SAMUEL, July 23, 1959, husband of the late Ray Greenwald, beloved father of Mrs. Dorothy Levison and Mrs. Marian Kling, dear brother of Mrs. Ida Steinberg, Mrs. Bertha Kantor, Bluma, Morris, and Frank Greenwald.",
    "image_file": "clippings/1959-07-23-samuel-notice.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1959-07-23_81_187/page/n23"
  },
  {
    "person_id": "samuel_gw",
    "name": "Samuel Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1959-07-23",
    "text_excerpt": "GREENWALD, SAMUEL, July 23, 1959, husband of the late Ray Greenwald, beloved father of Mrs. Dorothy Levison and Mrs. Marian Kling, dear brother of Mrs. Ida Steinberg, Mrs. Bertha Kantor, Bluma, Morris, and Frank Greenwald.",
    "image_file": "clippings/1959-07-23-samuel-notice.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_1959-07-23_81_187/page/n23"
  },
  {
    "person_id": "sarah_e",
    "name": "Sarah Eisenberg",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-11-04",
    "text_excerpt": "GERSTEIN, SARAH EISENBERG, Nov. 3, 1958, beloved wife of Sidney Gerstein, dear mother of Sally Gerstein, and Mrs. Glenda Greenwald, beloved daughter of Fannie and the late Joseph Eisenberg, dear sister of Adam Eisenberg. Funeral from the RINDSKOPF Chapel, 5212 Delmar bl., to Chesed Shel Emeth Cemetery.",
    "image_file": "clippings/1958-11-04-sarah-gerstein-death-notice.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-11-04_80_304/page/n17"
  },
  {
    "person_id": "sidney_g",
    "name": "Sidney Gerstein",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-11-04",
    "text_excerpt": "GERSTEIN, SARAH EISENBERG, Nov. 3, 1958, beloved wife of Sidney Gerstein, dear mother of Sally Gerstein, and Mrs. Glenda Greenwald, beloved daughter of Fannie and the late Joseph Eisenberg, dear sister of Adam Eisenberg. Funeral from the RINDSKOPF Chapel, 5212 Delmar bl., to Chesed Shel Emeth Cemetery.",
    "image_file": "clippings/1958-11-04-sarah-gerstein-death-notice.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-11-04_80_304/page/n17"
  },
  {
    "person_id": "gerrie",
    "name": "Glenda (Gigi) Gerstein",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-11-04",
    "text_excerpt": "GERSTEIN, SARAH EISENBERG, Nov. 3, 1958, beloved wife of Sidney Gerstein, dear mother of Sally Gerstein, and Mrs. Glenda Greenwald, beloved daughter of Fannie and the late Joseph Eisenberg, dear sister of Adam Eisenberg. Funeral from the RINDSKOPF Chapel, 5212 Delmar bl., to Chesed Shel Emeth Cemetery.",
    "image_file": "clippings/1958-11-04-sarah-gerstein-death-notice.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-11-04_80_304/page/n17"
  },
  {
    "person_id": "sally_gerstein",
    "name": "Sally Gerstein",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-11-04",
    "text_excerpt": "GERSTEIN, SARAH EISENBERG, Nov. 3, 1958, beloved wife of Sidney Gerstein, dear mother of Sally Gerstein, and Mrs. Glenda Greenwald, beloved daughter of Fannie and the late Joseph Eisenberg, dear sister of Adam Eisenberg. Funeral from the RINDSKOPF Chapel, 5212 Delmar bl., to Chesed Shel Emeth Cemetery.",
    "image_file": "clippings/1958-11-04-sarah-gerstein-death-notice.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-11-04_80_304/page/n17"
  },
  {
    "person_id": "joseph_e",
    "name": "Joseph Eisenberg",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-11-04",
    "text_excerpt": "GERSTEIN, SARAH EISENBERG, Nov. 3, 1958, beloved wife of Sidney Gerstein, dear mother of Sally Gerstein, and Mrs. Glenda Greenwald, beloved daughter of Fannie and the late Joseph Eisenberg, dear sister of Adam Eisenberg. Funeral from the RINDSKOPF Chapel, 5212 Delmar bl., to Chesed Shel Emeth Cemetery.",
    "image_file": "clippings/1958-11-04-sarah-gerstein-death-notice.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-11-04_80_304/page/n17"
  },
  {
    "person_id": "fanny_e",
    "name": "Fanny Eisenberg",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-11-04",
    "text_excerpt": "GERSTEIN, SARAH EISENBERG, Nov. 3, 1958, beloved wife of Sidney Gerstein, dear mother of Sally Gerstein, and Mrs. Glenda Greenwald, beloved daughter of Fannie and the late Joseph Eisenberg, dear sister of Adam Eisenberg. Funeral from the RINDSKOPF Chapel, 5212 Delmar bl., to Chesed Shel Emeth Cemetery.",
    "image_file": "clippings/1958-11-04-sarah-gerstein-death-notice.jpg",
    "source_url": "https://archive.org/details/per_st-louis-post-dispatch_st-louis-post-dispatch_1958-11-04_80_304/page/n17"
  },
  {
    "person_id": "minnie_c",
    "name": "Minna Cahners",
    "publication": "The Evening Bulletin (Providence), via Rhode Island Jewish Historical Association",
    "date": "1974-04-08",
    "text_excerpt": "Mrs. Charles Reeves, Women's Leader, Dies. Mrs. Minna (Connors) Reeves, 75, of 24 Stimson Ave., died today at Rhode Island Hospital. Born in Liverpool, England, of American parents, the late Samuel and Cecelia Connors. Wife of Charles Reeves. Funeral at Sugarman Memorial Chapel. Burial in Sharon Memorial Park, Sharon, Mass.",
    "image_file": "clippings/1974-04-08-minna-reeves.jpg",
    "source_url": "https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20Minna.pdf"
  },
  {
    "person_id": "charles_r",
    "name": "Charles Manes Reeves (former Kapstein)",
    "publication": "The Evening Bulletin (Providence), via Rhode Island Jewish Historical Association",
    "date": "1974-04-08",
    "text_excerpt": "Mrs. Charles Reeves, Women's Leader, Dies. Mrs. Minna (Connors) Reeves, 75, of 24 Stimson Ave. The wife of Charles Reeves. Besides her husband, she is survived by their children.",
    "image_file": "clippings/1974-04-08-minna-reeves.jpg",
    "source_url": "https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20Minna.pdf"
  },
  {
    "person_id": "minnie_c",
    "name": "Minna Cahners",
    "publication": "The New York Times",
    "date": "1998-02-15",
    "text_excerpt": "REEVES-Minna. Valentine remembrances and everlasting gratitude to my beloved lifegiver whose beauty, charm, and talent enhanced the quality and the joy of our family life.",
    "image_file": null,
    "source_url": "https://web.archive.org/web/20150527082003/http://www.nytimes.com/1998/02/15/classified/paid-notice-memorials-reeves-minna.html"
  },
  {
    "person_id": "william_r",
    "name": "William (Billy) Reeves",
    "publication": "Providence Journal, via Rhode Island Jewish Historical Association",
    "date": "1998-02-14",
    "text_excerpt": "DR. WILLIAM E. REEVES, 73, of 236 Freeman Parkway, a retired internist and geriatrician, died yesterday at home. He was the husband of Joan (Ress) Reeves. A son of the late Charles and Minna (Connors) Reeves. A 1946 graduate of Harvard University and 1959 graduate of New York Medical College. Burial in Lincoln Park Cemetery, Post Road, Warwick.",
    "image_file": "clippings/1998-02-14-william-reeves.jpg",
    "source_url": "https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf"
  },
  {
    "person_id": "ann_r",
    "name": "Joan Reeves",
    "publication": "Providence Journal, via Rhode Island Jewish Historical Association",
    "date": "1998-02-14",
    "text_excerpt": "DR. WILLIAM E. REEVES, 73, of 236 Freeman Parkway, a retired internist and geriatrician, died yesterday at home. He was the husband of Joan (Ress) Reeves.",
    "image_file": "clippings/1998-02-14-william-reeves.jpg",
    "source_url": "https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf"
  },
  {
    "person_id": "charles_r",
    "name": "Charles Manes Reeves (former Kapstein)",
    "publication": "Providence Journal, via Rhode Island Jewish Historical Association",
    "date": "1998-02-14",
    "text_excerpt": "DR. WILLIAM E. REEVES, 73. A lifelong Providence resident, he was a son of the late Charles and Minna (Connors) Reeves.",
    "image_file": "clippings/1998-02-14-william-reeves.jpg",
    "source_url": "https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf"
  },
  {
    "person_id": "minnie_c",
    "name": "Minna Cahners",
    "publication": "Providence Journal, via Rhode Island Jewish Historical Association",
    "date": "1998-02-14",
    "text_excerpt": "DR. WILLIAM E. REEVES, 73. A lifelong Providence resident, he was a son of the late Charles and Minna (Connors) Reeves.",
    "image_file": "clippings/1998-02-14-william-reeves.jpg",
    "source_url": "https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf"
  },
  {
    "person_id": "norma_r",
    "name": "Norma Reeves",
    "publication": "The Westerly Sun / Legacy",
    "date": "2020-12-06",
    "text_excerpt": "Norma Reeves Rachlin passed away peacefully the morning of November 24th. Born in Providence, RI, in 1923 to Minna Connors and Charles Reeves, she was the second oldest of 11 children. She graduated with a BA from RISD and a Master's degree in education from Mitchell College. Norma married David Rachlin in 1950.",
    "image_file": null,
    "source_url": "https://www.legacy.com/us/obituaries/thewesterlysun/name/norma-rachlin-obituary?id=8285675"
  },
  {
    "person_id": "stevens_k",
    "name": "Sherwin Kapstein",
    "publication": "Rhode Island Jewish Historical Association obituary archive",
    "date": "2009-03-24",
    "text_excerpt": "KAPSTEIN, SHERWIN, d. March 24, 2009. Born January 5, 1917. Son of Max and Rose Kapstein. Youngest of 12 children. Attended Brown University, graduated with a BA in 1939. Entered the US Navy in 1942, serving as a Lt. JG during World War II. Funeral services at Temple Emanuel, Providence.",
    "image_file": "clippings/2009-03-24-sherwin-kapstein.jpg",
    "source_url": "https://rijha.org/wp-content/uploads/Obituaries/K/Kapstein,%20Sherwin.pdf"
  },
  {
    "person_id": "becky_t",
    "name": "Rebecca (Becky) Primock",
    "publication": "The Denver Jewish News",
    "date": "1922-03-15",
    "text_excerpt": "Mr. and Mrs. Harry Primock of Minneapolis donated to the Jewish War Sufferers of Europe. Mrs. Primock will be remembered in Denver as the daughter of Mr. and Mrs. Tokarsky of this city.",
    "image_file": "clippings/rose-tokarsky-hoffman-wedding-1922-03-15-denver-jewish-news-p3-screenshot.png",
    "source_url": "https://www.loc.gov/resource/sn91052360/1922-03-15/ed-1/"
  },
  {
    "person_id": "harry_primock",
    "name": "Harry Howard Primock",
    "publication": "The Denver Jewish News",
    "date": "1922-03-15",
    "text_excerpt": "Mr. and Mrs. Harry Primock of Minneapolis donated to the Jewish War Sufferers of Europe. Mrs. Primock will be remembered in Denver as the daughter of Mr. and Mrs. Tokarsky of this city.",
    "image_file": "clippings/rose-tokarsky-hoffman-wedding-1922-03-15-denver-jewish-news-p3-screenshot.png",
    "source_url": "https://www.loc.gov/resource/sn91052360/1922-03-15/ed-1/"
  },
  {
    "person_id": "benjamin_t",
    "name": "Benjamin Tokarsky",
    "publication": "The Denver Jewish News",
    "date": "1923-03-07",
    "text_excerpt": "Mr. and Mrs. B. Tokarsky and the Ladies' Auxiliary of the Beth Joseph have given two Safer Torahs to the Synagog. The ceremony is to be held Sunday, March 11.",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1923-03-07/ed-1/"
  },
  {
    "person_id": "esther_s",
    "name": "Esther (Silverman) Tokarsky",
    "publication": "The Denver Jewish News",
    "date": "1923-03-07",
    "text_excerpt": "Mr. and Mrs. B. Tokarsky and the Ladies' Auxiliary of the Beth Joseph have given two Safer Torahs to the Synagog. The ceremony is to be held Sunday, March 11.",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1923-03-07/ed-1/"
  },
  {
    "person_id": "sam_t",
    "name": "Sam Tokarsky",
    "publication": "Intermountain Jewish News",
    "date": "1926-09-09",
    "text_excerpt": "Mr. Sam Tokarsky of the Manhattan Athletic Club, of Salt Lake City, is visiting in Denver with his parents.",
    "image_file": null,
    "source_url": "https://archive.org/details/per_intermountain-jewish-news_1926-09"
  },
  {
    "person_id": "shirley_t",
    "name": "Shirley (Sarah) Irene Bloom",
    "publication": "The Denver Jewish News",
    "date": "1921-06-22",
    "text_excerpt": "Anna, the daughter of Mr. and Mrs. Henry Finesilver, became the bride of Mr. Nathan Silverman. She was attended by the Misses Tokarsky, Isaacson, Balaban and Silverman. Mr. William Bloom was best man.",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1921-06-22/ed-1/"
  },
  {
    "person_id": "will_bloom",
    "name": "William (Will) Bloom",
    "publication": "The Denver Jewish News",
    "date": "1921-06-22",
    "text_excerpt": "Anna, the daughter of Mr. and Mrs. Henry Finesilver, became the bride of Mr. Nathan Silverman. She was attended by the Misses Tokarsky, Isaacson, Balaban and Silverman. Mr. William Bloom was best man.",
    "image_file": null,
    "source_url": "https://www.loc.gov/resource/sn91052360/1921-06-22/ed-1/"
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1990-12-09",
    "text_excerpt": "GREENWALD, FRANK, Dec. 7, 1990, beloved husband of Bertha Greenwald, dear father of Gerald (Glenda) Greenwald, Susan Farkas and Baruch (Ora) Greenwald, grandfather of 10. Funeral from BERGER Memorial. Interment Chesed Shel Emeth Cemetery, 7500 Olive Street Road.",
    "image_file": "clippings/1990-12-09-frank-greenwald-obit.png",
    "source_url": "https://www.newspapers.com/image/141281653/"
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "St. Louis Jewish Light",
    "date": "1990-12-12",
    "text_excerpt": "Frank Greenwald died December 7, 1990. The notice names children Gerald, Susan Farkas, and Baruch Greenwald, and siblings Chaika Steinberg, Bertha Kantor, Bluma, Samuel, and Morris Greenwald.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/image/303432732/"
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1950-05-26",
    "text_excerpt": "Marriage license: Frank Greenwald and Mrs. Bertha B. Raich, 5885A Wabada.",
    "image_file": "clippings/1950-05-26-frank-bertha-marriage-license.png",
    "source_url": "https://www.newspapers.com/image/138174542/"
  },
  {
    "person_id": "gerald",
    "name": "Gerald Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1990-12-09",
    "text_excerpt": "Frank Greenwald's obituary names his son Gerald (Glenda) Greenwald.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/image/141281653/"
  },
  {
    "person_id": "suzanne_gw",
    "name": "Suzanne Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1990-12-09",
    "text_excerpt": "Frank Greenwald's obituary names his daughter Susan Farkas.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/image/141281653/"
  },
  {
    "person_id": "baruch_gw2",
    "name": "Baruch Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1990-12-09",
    "text_excerpt": "Frank Greenwald's obituary names his son Baruch (Ora) Greenwald.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/image/141281653/"
  },
  {
    "person_id": "sidney_g",
    "name": "Sidney Gerstein",
    "publication": "St. Louis Post-Dispatch",
    "date": "1973-04-15",
    "text_excerpt": "GERSTEIN, SIDNEY, Fri., April 13, 1973, beloved husband of the late Sarah Gerstein, dear father of Mrs. Marc (Sally) Helfer and Mrs. Gerald (Glenda) Greenwald. Graveside service at Chesed Shel Emeth Cemetery, 7500 Olive St. Rd.",
    "image_file": "clippings/1973-04-15-sidney-gerstein-obit.png",
    "source_url": "https://www.newspapers.com/image/140681369/"
  },
  {
    "person_id": "sidney_g",
    "name": "Sidney Gerstein",
    "publication": "St. Louis Jewish Light",
    "date": "1973-04-25",
    "text_excerpt": "SIDNEY GERSTEIN, 64, 7427 Chamberlain, died April 13. Husband of the late Sarah Gerstein; father of Sally Helfer (Mrs. Marc) and Glenda Greenwald.",
    "image_file": "clippings/1973-04-25-sidney-gerstein-jewish-light.png",
    "source_url": "https://www.newspapers.com/image/303654108/"
  },
  {
    "person_id": "gerrie",
    "name": "Glenda (Gigi) Gerstein",
    "publication": "St. Louis Post-Dispatch",
    "date": "1973-04-15",
    "text_excerpt": "Sidney Gerstein's notice names his daughter Glenda Lee (Mrs. Gerald) Greenwald.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/image/140681369/"
  },
  {
    "person_id": "sally_gerstein",
    "name": "Sally Gerstein",
    "publication": "St. Louis Post-Dispatch",
    "date": "1973-04-15",
    "text_excerpt": "Sidney Gerstein's notice names his daughter Sally Ann (Mrs. Marc) Helfer.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/image/140681369/"
  },
  {
    "person_id": "fanny_sol",
    "name": "Fanny Gerstein",
    "publication": "St. Louis Jewish Light",
    "date": "1967-02-01",
    "text_excerpt": "FEIGA GERSTEIN HOFFMAN, 74, Delmar Gardens, died January 1. Widow of the late Sol Hoffman; mother of Sidney Gerstein; grandmother of Sally Ann Gerstein and Mrs. Glenda Lee Greenwald.",
    "image_file": "clippings/1967-02-01-feiga-gerstein-hoffman-obit.png",
    "source_url": "https://www.newspapers.com/image/303757847/"
  },
  {
    "person_id": "sidney_g",
    "name": "Sidney Gerstein",
    "publication": "St. Louis Jewish Light",
    "date": "1967-02-01",
    "text_excerpt": "Feiga Gerstein Hoffman, widow of Sol Hoffman, mother of Sidney Gerstein, died January 1, 1967.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/image/303757847/"
  },
  {
    "person_id": "sol",
    "name": "Sol Hoffman",
    "publication": "St. Louis Jewish Light",
    "date": "1967-02-01",
    "text_excerpt": "Feiga Gerstein Hoffman, widow of Sol Hoffman, died January 1, 1967.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/image/303757847/"
  },
  {
    "person_id": "fanny_e",
    "name": "Fanny Eisenberg",
    "publication": "St. Louis Post-Dispatch",
    "date": "1969-01-20",
    "text_excerpt": "Fannie Eisenberg died January 19, 1969, widow of Joseph Eisenberg. Buried at Chesed Shel Emeth Cemetery. Mother of Sally/Sarah (Sidney) Gerstein and Steven (Helen) Eisenberg of Kansas City.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/image/140143166/"
  },
  {
    "person_id": "joseph_e",
    "name": "Joseph Eisenberg",
    "publication": "St. Louis Post-Dispatch",
    "date": "1969-01-20",
    "text_excerpt": "Fannie Eisenberg, widow of Joseph Eisenberg, died January 19, 1969.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/image/140143166/"
  },
  {
    "person_id": "sarah_e",
    "name": "Sarah Eisenberg",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-11-04",
    "text_excerpt": "Sarah Eisenberg Gerstein, beloved daughter of Fannie and the late Joseph Eisenberg, dear sister of Adam Eisenberg.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/image/139877346/"
  },
  {
    "person_id": "samuel_gw",
    "name": "Samuel Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1959-07-23",
    "text_excerpt": "FUNERAL TO BE TOMORROW FOR SAMUEL GREENWALD. Funeral services for Samuel Greenwald, an owner of Schaeffer Produce Co., will be held tomorrow at 10 a.m. at Berger Memorial. Burial will be at Chesed Shel Emeth Cemetery. Mr. Greenwald, 62 years old, lived at 5904 Enright avenue. He died today of a heart ailment.",
    "image_file": "clippings/1959-07-23-samuel-greenwald-obit.png",
    "source_url": "https://www.newspapers.com/image/140478790/"
  },
  {
    "person_id": "esther_handsher",
    "name": "Esther (Weinhaus) Handsher",
    "publication": "St. Louis Post-Dispatch",
    "date": "1973-03-21",
    "text_excerpt": "HANDSHER, ESTHER, March 20, 1973, beloved mother of Gary, Sandra and David Handsher, dear sister of Dave Weinhaus. Graveside service at Chesed Shel Emeth Cemetery, 7500 Olive St. Rd.",
    "image_file": "clippings/1973-03-21-david-handsher-obit.png",
    "source_url": "https://www.newspapers.com/image/140227068/"
  },
  {
    "person_id": "david_handsher",
    "name": "David Handsher",
    "publication": "St. Louis Post-Dispatch",
    "date": "1973-03-21",
    "text_excerpt": "HANDSHER, ESTHER, March 20, 1973, beloved mother of Gary, Sandra and David Handsher, dear sister of Dave Weinhaus. David Handsher in this notice is Esther's son.",
    "image_file": "clippings/1973-03-21-david-handsher-obit.png",
    "source_url": "https://www.newspapers.com/image/140227068/"
  },
  {
    "person_id": "esther_handsher",
    "name": "Esther (Weinhaus) Handsher",
    "publication": "St. Louis Jewish Light",
    "date": "1973-04-04",
    "text_excerpt": "ESTHER HANDSHER, 59, 633A Canterbury, died March 20. Mother of Gary, Sandra and David Handsher; sister of Dave Weinhaus.",
    "image_file": "clippings/1973-04-04-esther-handsher-obit.png",
    "source_url": "https://www.newspapers.com/image/303650524/"
  },
  {
    "person_id": "leah_w",
    "name": "Leah Weinhaus",
    "publication": "St. Louis Post-Dispatch",
    "date": "1973-03-21",
    "text_excerpt": "Esther Handsher, sister of Dave Weinhaus, died March 20, 1973. Leah Greenwald's 1949 notice named her sister Mrs. Esther Handsher.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/image/140227068/"
  },
  {
    "person_id": "gerrie",
    "name": "Glenda (Gigi) Gerstein",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-01-05",
    "text_excerpt": "Miss Glenda Gerstein to Be August Bride. Engagement announced at a cocktail party at 7427 Chamberlain avenue, University City, Dec. 28. University City High School graduate and Smith College sophomore. Granddaughter of the late Sam Gerstein.",
    "image_file": "clippings/1958-01-05-glenda-gerstein-engagement.png",
    "source_url": "https://www.newspapers.com/image/140165582/"
  },
  {
    "person_id": "gerald",
    "name": "Gerald Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-01-05",
    "text_excerpt": "Gerald Greenwald, graduated cum laude from Princeton University in 1957, engaged to Miss Glenda Lee Gerstein.",
    "image_file": "clippings/1958-01-05-glenda-gerstein-engagement.png",
    "source_url": "https://www.newspapers.com/image/140165582/"
  },
  {
    "person_id": "fanny_sol",
    "name": "Fanny (Kraiselman) Gerstein",
    "publication": "St. Louis Globe-Democrat",
    "date": "1937-03-24",
    "text_excerpt": "Solomon Hoffman, 5718 Waterman / Mrs. Feiga Gerstein, 1241 North Kingshighway.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/browse/united-states/missouri/st-louis/st-louis-globe-democrat_18366/1937/03/"
  },
  {
    "person_id": "sol",
    "name": "Sol Hoffman",
    "publication": "St. Louis Globe-Democrat",
    "date": "1937-03-24",
    "text_excerpt": "Solomon Hoffman, 5718 Waterman / Mrs. Feiga Gerstein, 1241 North Kingshighway.",
    "image_file": null,
    "source_url": "https://www.newspapers.com/browse/united-states/missouri/st-louis/st-louis-globe-democrat_18366/1937/03/"
  },
  {
    "person_id": "sam_gerstein",
    "name": "Sam Gerstein",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-01-05",
    "text_excerpt": "Miss Glenda Lee Gerstein is a granddaughter of Mrs. Joseph Eisenberg and the Mr. Eisenberg and Mrs. Sol Hoffman and the late Sam Gerstein.",
    "image_file": "clippings/1958-01-05-glenda-gerstein-engagement.png",
    "source_url": "https://www.newspapers.com/image/140165582/"
  },
  {
    "person_id": "sidney_g",
    "name": "Sidney Gerstein",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-01-05",
    "text_excerpt": "Mr. and Mrs. Sidney Gerstein announced the engagement of their daughter, Miss Glenda Lee Gerstein. The notice names the late Sam Gerstein.",
    "image_file": "clippings/1958-01-05-glenda-gerstein-engagement.png",
    "source_url": "https://www.newspapers.com/image/140165582/"
  },
  {
    "person_id": "gerrie",
    "name": "Glenda (Gigi) Gerstein",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-07-13",
    "text_excerpt": "MRS. GERALD GREENWALD, the former Miss Glenda Lee Gerstein.",
    "image_file": "clippings/1958-07-13-mrs-gerald-greenwald-wedding-portrait.png",
    "source_url": "https://www.newspapers.com/image/141996460/"
  },
  {
    "person_id": "gerald",
    "name": "Gerald Greenwald",
    "publication": "St. Louis Post-Dispatch",
    "date": "1958-07-13",
    "text_excerpt": "MRS. GERALD GREENWALD, the former Miss Glenda Lee Gerstein.",
    "image_file": "clippings/1958-07-13-mrs-gerald-greenwald-wedding-portrait.png",
    "source_url": "https://www.newspapers.com/image/141996460/"
  },
  {
    "person_id": "boruch_gw",
    "name": "Boruch Greenwald (Grinwald)",
    "publication": "1930 United States Federal Census",
    "date": "1930-04-01",
    "text_excerpt": "5205 Gilmore Ave, St. Louis. Ben Greenauld, 65, born Russia, immigrated 1921, alien, retired. Kaller 63. Blume 35, Morris 28, Frank 24. Daughter Bertha Kenter 38 and grandson Nathan Kenter 4.",
    "image_file": "clippings/ben-kala-greenwald-frank-household-1930-census-gilmore-ave.jpg",
    "source_url": "https://www.ancestry.com/search/collections/6224/records/3903782"
  },
  {
    "person_id": "keila_f",
    "name": "Keila 'Kala' Furer",
    "publication": "1930 United States Federal Census",
    "date": "1930-04-01",
    "text_excerpt": "Kaller Greenauld, 63, wife of Ben, at 5205 Gilmore Ave, St. Louis.",
    "image_file": "clippings/ben-kala-greenwald-frank-household-1930-census-gilmore-ave.jpg",
    "source_url": "https://www.ancestry.com/search/collections/6224/records/3903782"
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "1930 United States Federal Census",
    "date": "1930-04-01",
    "text_excerpt": "Frank Greenauld, 24, son, at 5205 Gilmore Ave, St. Louis, with Ben and Kaller.",
    "image_file": "clippings/ben-kala-greenwald-frank-household-1930-census-gilmore-ave.jpg",
    "source_url": "https://www.ancestry.com/search/collections/6224/records/3903764"
  },
  {
    "person_id": "sidney_g",
    "name": "Sidney Gerstein",
    "publication": "U.S. WWII draft registration",
    "date": "1940-10-16",
    "text_excerpt": "Sidney Gerstein, serial 1973. Born March 10, 1910, Russia. 5791 Kingsbury, St. Louis. Employer Rozelle Inc. Next of kin wife Sarah Gerstein.",
    "image_file": "clippings/sidney-gerstein-wwii-draft-card-1940.jpg",
    "source_url": "https://www.ancestry.com/search/collections/2238/records/15591520"
  },
  {
    "person_id": "sidney_g",
    "name": "Sidney Gerstein",
    "publication": "1930 United States Federal Census",
    "date": "1930-04-01",
    "text_excerpt": "5108 Easton Ave, St. Louis. Sidney Gerstein, 21, head. Mother Faren, 38. Immigrated 1927, alien, grocery clerk.",
    "image_file": "clippings/sidney-feiga-gerstein-1930-census-easton-ave.jpg",
    "source_url": "https://www.ancestry.com/search/collections/6224/records/1353436"
  },
  {
    "person_id": "fanny_sol",
    "name": "Fanny (Kraiselman) Gerstein",
    "publication": "1930 United States Federal Census",
    "date": "1930-04-01",
    "text_excerpt": "Faren Gerstein, 38, mother, at 5108 Easton Ave, St. Louis, with son Sidney, 21.",
    "image_file": "clippings/sidney-feiga-gerstein-1930-census-easton-ave.jpg",
    "source_url": "https://www.ancestry.com/search/collections/6224/records/1353436"
  },
  {
    "person_id": "sidney_g",
    "name": "Sidney Gerstein",
    "publication": "1940 United States Federal Census",
    "date": "1940-04-01",
    "text_excerpt": "5791 Kingsbury Ave, St. Louis. Sidney 32, Sarah 28, Sally A 3, Glendo 2, and a maid. Naturalized, business owner.",
    "image_file": "clippings/sidney-sarah-gerstein-household-1940-census-kingsbury.jpg",
    "source_url": "https://www.ancestry.com/search/collections/2442/records/87257943"
  },
  {
    "person_id": "sarah_e",
    "name": "Sarah Eisenberg",
    "publication": "1940 United States Federal Census",
    "date": "1940-04-01",
    "text_excerpt": "Sarah Gerstein, 28, wife, at 5791 Kingsbury Ave, St. Louis, with Sidney, Sally A, and Glendo.",
    "image_file": "clippings/sidney-sarah-gerstein-household-1940-census-kingsbury.jpg",
    "source_url": "https://www.ancestry.com/search/collections/2442/records/87257943"
  },
  {
    "person_id": "sidney_g",
    "name": "Sidney Gerstein",
    "publication": "1950 United States Federal Census",
    "date": "1950-04-01",
    "text_excerpt": "University City. 7421 Chamberlain Ave, indexed as Cham Herlain. Sidney Gerstein, wholesale drugs owner, with Sarah, Sally, and Glenda.",
    "image_file": "clippings/sidney-sarah-gerstein-household-1950-census-university-city.jpg",
    "source_url": "https://www.ancestry.com/search/collections/62308/records/139830983"
  },
  {
    "person_id": "sarah_e",
    "name": "Sarah Eisenberg",
    "publication": "1950 United States Federal Census",
    "date": "1950-04-01",
    "text_excerpt": "Sarah Gerstein, wife, University City, 7421 Chamberlain Ave, with Sidney, Sally, and Glenda.",
    "image_file": "clippings/sidney-sarah-gerstein-household-1950-census-university-city.jpg",
    "source_url": "https://www.ancestry.com/search/collections/62308/records/139830983"
  },
  {
    "person_id": "benjamin_t",
    "name": "Benjamin Tokarsky",
    "publication": "1910 United States Federal Census",
    "date": "1910-04-15",
    "text_excerpt": "2715 Arapahoe St, Denver. Benjamin Tokarsky, 45, tailor, born Russia, immigrated 1888, naturalized. Esther 45. Children Jennie 22, Samuel 17, Rose 15, Minnie 13, Harry 11, Sarah 8.",
    "image_file": "clippings/benjamin-esther-tokarsky-household-1910-census-denver-arapahoe-st.jpg",
    "source_url": "https://www.ancestry.com/search/collections/7884/records/2000051"
  },
  {
    "person_id": "esther_s",
    "name": "Esther (Silverman) Tokarsky",
    "publication": "1910 United States Federal Census",
    "date": "1910-04-15",
    "text_excerpt": "Esther Tokarsky, 45, wife of Benjamin, at 2715 Arapahoe St, Denver.",
    "image_file": "clippings/benjamin-esther-tokarsky-household-1910-census-denver-arapahoe-st.jpg",
    "source_url": "https://www.ancestry.com/search/collections/7884/records/2000051"
  },
  {
    "person_id": "rose_t",
    "name": "Rose Tokarsky",
    "publication": "1910 United States Federal Census",
    "date": "1910-04-15",
    "text_excerpt": "Rose Tokarsky, 15, daughter, at 2715 Arapahoe St, Denver, with Benjamin and Esther.",
    "image_file": "clippings/benjamin-esther-tokarsky-household-1910-census-denver-arapahoe-st.jpg",
    "source_url": "https://www.ancestry.com/search/collections/7884/records/2000051"
  },
  {
    "person_id": "esther_s",
    "name": "Esther (Silverman) Tokarsky",
    "publication": "1930 United States Federal Census",
    "date": "1930-04-01",
    "text_excerpt": "2514 Champa St, Denver. Esther Tokarsky, 63, widowed, born Poland, immigrated 1890, married at 20. Same dwelling: Lucile L Bates, 27, and son Earl, 8.",
    "image_file": "clippings/esther-tokarsky-widowed-1930-census-denver-champa-st.jpg",
    "source_url": "https://www.ancestry.com/search/collections/6224/records/101508439"
  },
  {
    "person_id": "charles_r",
    "name": "Charles Manes Reeves (former Kapstein)",
    "publication": "U.S. WWI draft registration",
    "date": "1917-06-05",
    "text_excerpt": "Charles Reeves Kapstein. Born May 7, 1894, Massachusetts. 138 Congdon St, Providence. Single. Medium build, brown hair, blue eyes.",
    "image_file": "clippings/charles-reeves-kapstein-wwi-draft-card-1917-providence.jpg",
    "source_url": "https://www.ancestry.com/search/collections/6482/records/10923075"
  },
  {
    "person_id": "charles_r",
    "name": "Charles Manes Reeves (former Kapstein)",
    "publication": "U.S. WWII draft registration",
    "date": "1942-04-27",
    "text_excerpt": "Charles Manes Reeves. Born May 7, 1894, Fall River, Massachusetts. 24 Stimson Ave, Providence. Next of kin Mrs. M. C. Reeves.",
    "image_file": "clippings/charles-manes-reeves-wwii-draft-card-1942-providence.jpg",
    "source_url": "https://www.ancestry.com/search/collections/1002/records/431044"
  },
  {
    "person_id": "minnie_c",
    "name": "Minna Cahners",
    "publication": "Boston marriage register",
    "date": "1921-04-09",
    "text_excerpt": "No. 1592. Charles R. Kapstein, 26, wool dealer, Fall River, Providence, parents Max J. Kapstein and Rose Manes. Minna M. Connors, 22, Russia, 119 Homestead St, Boston, parents Samuel Connors and Celia Kopit. Married April 9, 1921, by Joseph A. Cahalan, Justice of the Peace.",
    "image_file": "clippings/charles-kapstein-minna-connors-boston-marriage-register-1921-no1592-fs.jpg",
    "source_url": null
  },
  {
    "person_id": "charles_r",
    "name": "Charles Manes Reeves (former Kapstein)",
    "publication": "Boston marriage register",
    "date": "1921-04-09",
    "text_excerpt": "No. 1592, page 123. Charles R. Kapstein married Minna M. Connors in Boston on April 9, 1921.",
    "image_file": "clippings/charles-kapstein-minna-connors-boston-marriage-register-1921-no1592-fs.jpg",
    "source_url": null
  },
  {
    "person_id": "minnie_c",
    "name": "Minna Cahners",
    "publication": "Boston marriage license",
    "date": "1921-04-09",
    "text_excerpt": "Certificate of intention and marriage license for Charles R. Kapstein and Minna M. Connors, Boston, April 1921.",
    "image_file": "clippings/charles-kapstein-minna-connors-marriage-license-1921-boston-fs.jpg",
    "source_url": null
  },
  {
    "person_id": "charles_r",
    "name": "Charles Manes Reeves (former Kapstein)",
    "publication": "Boston marriage license",
    "date": "1921-04-09",
    "text_excerpt": "Marriage license for Charles R. Kapstein and Minna M. Connors, Boston, April 1921.",
    "image_file": "clippings/charles-kapstein-minna-connors-marriage-license-1921-boston-fs.jpg",
    "source_url": null
  },
  {
    "person_id": "minnie_c",
    "name": "Minna Cahners",
    "publication": "Portland Press Herald",
    "date": "1938-06-04",
    "text_excerpt": "Old Orchard Beach summer resident, mother of 10, to receive Master of Laws degree. Mrs. Charles M. Reeves studied at Portia Law School in Boston.",
    "image_file": "clippings/charles-reeves-old-orchard-beach-1938-06-04-portland-press-herald-p1.jpg",
    "source_url": null
  },
  {
    "person_id": "charles_r",
    "name": "Charles Manes Reeves (former Kapstein)",
    "publication": "Portland Press Herald",
    "date": "1938-06-04",
    "text_excerpt": "Mrs. Charles M. Reeves of Old Orchard Beach, mother of 10, to receive a Master of Laws degree from Portia Law School.",
    "image_file": "clippings/charles-reeves-old-orchard-beach-1938-06-04-portland-press-herald-p1.jpg",
    "source_url": null
  },
  {
    "person_id": "minnie_c",
    "name": "Minna Cahners",
    "publication": "Portland Press Herald",
    "date": "1938-06-04",
    "text_excerpt": "For five years Charles coaxed me to study law. I registered at Portia in September 1932, took a recess for Eleanor in February 1933, and June was born June 14, 1934.",
    "image_file": "clippings/charles-reeves-old-orchard-beach-1938-06-04-portland-press-herald-p2.png",
    "source_url": null
  },
  {
    "person_id": "eleanor",
    "name": "Eleanor Reeves",
    "publication": "Portland Press Herald",
    "date": "1938-06-04",
    "text_excerpt": "Minna Reeves took a recess from Portia Law School for the birth of Eleanor in February 1933.",
    "image_file": "clippings/charles-reeves-old-orchard-beach-1938-06-04-portland-press-herald-p2.png",
    "source_url": null
  },
  {
    "person_id": "charles_r",
    "name": "Charles Manes Reeves (former Kapstein)",
    "publication": "Biddeford-Saco Journal",
    "date": "1939-06-03",
    "text_excerpt": "Reeves children named among Old Orchard High School prom guests.",
    "image_file": "clippings/reeves-children-old-orchard-high-prom-1939-06-03-biddeford-saco-journal-p3.jpg",
    "source_url": null
  },
  {
    "person_id": "charles_r",
    "name": "Charles Manes Reeves (former Kapstein)",
    "publication": "Biddeford-Saco Journal",
    "date": "1940-04-22",
    "text_excerpt": "Charles M. Reeves camps on Surf Street, Old Orchard Beach, after the April 1940 storm.",
    "image_file": "clippings/charles-m-reeves-camps-surf-street-storm-1940-04-22-biddeford-saco-journal-p1.jpg",
    "source_url": null
  },
  {
    "person_id": "charles_r",
    "name": "Charles Manes Reeves (former Kapstein)",
    "publication": "Portland Press Herald",
    "date": "1940-04-24",
    "text_excerpt": "Charles M. Reeves camps undermined by the Old Orchard Beach storm.",
    "image_file": "clippings/charles-m-reeves-camps-undermined-1940-04-24-portland-press-herald-p16-screenshot.png",
    "source_url": null
  },
  {
    "person_id": "celia_c",
    "name": "Celia Cahners",
    "publication": "1920 United States Federal Census",
    "date": "1920-01-01",
    "text_excerpt": "546 Pearl Street, Stoughton. Celia Connors, 49, widow, born Russia, immigrated 1889. Daughter Minnie, 21, saleslady, immigrated 1897.",
    "image_file": "clippings/celia-minnie-connors-1920-census-stoughton-pearl-st.jpg",
    "source_url": null
  },
  {
    "person_id": "minnie_c",
    "name": "Minna Cahners",
    "publication": "1920 United States Federal Census",
    "date": "1920-01-01",
    "text_excerpt": "Minnie Connors, 21, daughter, saleslady, at 546 Pearl Street, Stoughton, with mother Celia.",
    "image_file": "clippings/celia-minnie-connors-1920-census-stoughton-pearl-st.jpg",
    "source_url": null
  },
  {
    "person_id": "boruch_gw",
    "name": "Boruch Greenwald (Grinwald)",
    "publication": "SS Lapland passenger manifest",
    "date": "1921-03-28",
    "text_excerpt": "SS Lapland from Antwerp, arrived New York March 28, 1921. Grinwald Boruch, 55, merchant, Shepetovka, with Bluma, 22, and Froim, 15.",
    "image_file": "clippings/boruch-grinwald-family-ss-lapland-manifest-1921-03-28-p120.jpg",
    "source_url": null
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "SS Lapland passenger manifest",
    "date": "1921-03-28",
    "text_excerpt": "Froim Grinwald, 15, arrived New York March 28, 1921, on the SS Lapland with father Boruch and sister Bluma.",
    "image_file": "clippings/boruch-grinwald-family-ss-lapland-manifest-1921-03-28-p120.jpg",
    "source_url": null
  },
  {
    "person_id": "bluma_gw",
    "name": "Bluma Greenwald",
    "publication": "SS Lapland passenger manifest",
    "date": "1921-03-28",
    "text_excerpt": "Bluma Grinwald, 22, arrived New York March 28, 1921, on the SS Lapland.",
    "image_file": "clippings/boruch-grinwald-family-ss-lapland-manifest-1921-03-28-p120.jpg",
    "source_url": null
  },
  {
    "person_id": "samuel_gw",
    "name": "Samuel Greenwald",
    "publication": "SS Lapland passenger manifest",
    "date": "1921-03-28",
    "text_excerpt": "Destination on the reverse: son Samuel Greenwald, 2945 Dickson Street, St. Louis.",
    "image_file": "clippings/boruch-grinwald-family-ss-lapland-manifest-1921-03-28-p120-reverse.jpg",
    "source_url": null
  },
  {
    "person_id": "boruch_gw",
    "name": "Boruch Greenwald (Grinwald)",
    "publication": "SS Lapland passenger manifest",
    "date": "1921-03-28",
    "text_excerpt": "Reverse of the Lapland page, naming the St. Louis destination.",
    "image_file": "clippings/boruch-grinwald-family-ss-lapland-manifest-1921-03-28-p120-reverse.jpg",
    "source_url": null
  },
  {
    "person_id": "samuel_gw",
    "name": "Samuel Greenwald",
    "publication": "1920 United States Federal Census",
    "date": "1920-01-01",
    "text_excerpt": "2945 Dickson Street, St. Louis. Samuel Greenwald, 22, egg candler, and Bertha, 24, roomers with the Goodman family.",
    "image_file": "clippings/samuel-bertha-greenwald-1920-census-st-louis-dickson-st.jpg",
    "source_url": null
  },
  {
    "person_id": "boruch_gw",
    "name": "Boruch Greenwald (Grinwald)",
    "publication": "St. Louis Globe-Democrat",
    "date": "1932-05-19",
    "text_excerpt": "5205 Gilmore Ave. Five-room brick bungalow, bath, furnace, fifty-foot lot.",
    "image_file": "clippings/5205-gilmore-ave-rental-ad-1932-05-19-st-louis-globe-democrat-p15.png",
    "source_url": null
  },
  {
    "person_id": "gedalyah_w",
    "name": "Gedalyah Weinhaus",
    "publication": "1921 Lida Sejm voter list",
    "date": "1921-12-13",
    "text_excerpt": "WEJNHAUS Gdala, 52, cantor, and Sosia, 46, Krzywa 27, Lida.",
    "image_file": "clippings/A-weinhaus-lida-sejm-voters-1921.png",
    "source_url": null
  },
  {
    "person_id": "sonya_k",
    "name": "Soszia Kazdan",
    "publication": "1921 Lida Sejm voter list",
    "date": "1921-12-13",
    "text_excerpt": "WEJNHAUS Sosia, 46, with Gdala, cantor, at Krzywa 27, Lida.",
    "image_file": "clippings/A-weinhaus-lida-sejm-voters-1921.png",
    "source_url": null
  },
  {
    "person_id": "gedalyah_w",
    "name": "Gedalyah Weinhaus",
    "publication": "St. Louis Post-Dispatch",
    "date": "1934-09-01",
    "text_excerpt": "Funeral services for Cantor Gedaliah Weinhaus of Shaare Zedek Temple, who died yesterday, age 60, a native of Lithuania, brought here in 1922 by the congregation.",
    "image_file": "clippings/cantor-gdalia-weinhaus-funeral-1934-09-01-st-louis-post-dispatch-p5.png",
    "source_url": null
  },
  {
    "person_id": "bela_berdowski",
    "name": "Bela (Beila, Bejla) (Weinhaus) Berdowska",
    "publication": "JewishGen Lida revision lists",
    "date": "1905-01-01",
    "text_excerpt": "Lida Berdowski revision lists, 1818 to 1874, and the 1905 family list: Notko son of Mordukh, Iankel son of Notko, Shlioma son of Iankel, and Beniamin.",
    "image_file": "clippings/A-berdowski-lida-revision-lists.png",
    "source_url": null
  },
  {
    "person_id": "bela_berdowski",
    "name": "Bela (Beila, Bejla) (Weinhaus) Berdowska",
    "publication": "JRI-Poland Lodz Survivors",
    "date": "1939-01-01",
    "text_excerpt": "Lodz Survivors 1939, address Lida: Grzegorz born 1897, Bela born 1902, Ajzyk born 1929.",
    "image_file": "clippings/jri-poland-berdowski-lodz-survivors-1939-address-lida.png",
    "source_url": null
  },
  {
    "person_id": "gesiel_berdowski",
    "name": "Gesiel (Getzel, Gesel, Grzegorz) Berdowski",
    "publication": "JRI-Poland Lodz Survivors",
    "date": "1939-01-01",
    "text_excerpt": "Grzegorz Berdowski, born 1897, Lodz Survivors list, address Lida.",
    "image_file": "clippings/jri-poland-berdowski-lodz-survivors-1939-address-lida.png",
    "source_url": null
  },
  {
    "person_id": "isaac_berdowski",
    "name": "Isaac (Ajzyk, Ajzik, Eisig) Berdowski",
    "publication": "JRI-Poland Lodz Survivors",
    "date": "1939-01-01",
    "text_excerpt": "Ajzyk Berdowski, born 1929, Lodz Survivors list, address Lida.",
    "image_file": "clippings/jri-poland-berdowski-lodz-survivors-1939-address-lida.png",
    "source_url": null
  },
  {
    "person_id": "joseph_e",
    "name": "Joseph Eisenberg",
    "publication": "1926 Census of the Prairie Provinces",
    "date": "1926-06-01",
    "text_excerpt": "Joseph Eisenberg household, Winnipeg, Manitoba. Both spouses born in Russia.",
    "image_file": "clippings/joseph-eisenberg-1926-prairie-census-winnipeg-fs-viewer-screenshot.png",
    "source_url": null
  },
  {
    "person_id": "fanny_e",
    "name": "Fanny (Slivko) Eisenberg",
    "publication": "1926 Census of the Prairie Provinces",
    "date": "1926-06-01",
    "text_excerpt": "Fanny Eisenberg in the Joseph Eisenberg household, Winnipeg, 1926.",
    "image_file": "clippings/joseph-eisenberg-1926-prairie-census-winnipeg-fs-viewer-screenshot.png",
    "source_url": null
  },
  {
    "person_id": "joseph_e",
    "name": "Joseph Eisenberg",
    "publication": "1931 Census of Canada",
    "date": "1931-06-01",
    "text_excerpt": "Joseph and Fanny Eisenberg, Winnipeg, 568 Aberdeen Street, with Adam and Sarah.",
    "image_file": "clippings/joseph-fanny-eisenberg-1931-canada-census-winnipeg-fs.jpg",
    "source_url": null
  },
  {
    "person_id": "fanny_e",
    "name": "Fanny (Slivko) Eisenberg",
    "publication": "1931 Census of Canada",
    "date": "1931-06-01",
    "text_excerpt": "Fanny Eisenberg with Joseph, Adam, and Sarah at 568 Aberdeen Street, Winnipeg.",
    "image_file": "clippings/joseph-fanny-eisenberg-1931-canada-census-winnipeg-fs.jpg",
    "source_url": null
  },
  {
    "person_id": "joseph_e",
    "name": "Joseph Eisenberg",
    "publication": "St. Louis Post-Dispatch",
    "date": "1948-10-08",
    "text_excerpt": "Burial permits: Joseph Eisenberg, 62, University City.",
    "image_file": "clippings/joseph-eisenberg-serial-permits-death-notice-1948-10-08-st-louis-post-dispatch-p35.png",
    "source_url": null
  },
  {
    "person_id": "sidney_g",
    "name": "Sidney Gerstein",
    "publication": "St. Louis Globe-Democrat",
    "date": "1963-01-17",
    "text_excerpt": "Sidney Gerstein, president of Rozelle Inc., 268 South Fourth Street.",
    "image_file": "clippings/sidney-gerstein-rozelle-inc-new-corporations-1963-01-17-st-louis-globe-democrat-p10.png",
    "source_url": null
  },
  {
    "person_id": "benjamin_t",
    "name": "Benjamin Tokarsky",
    "publication": "1900 United States Federal Census",
    "date": "1900-06-01",
    "text_excerpt": "25 Pitt Street, Manhattan. Benjamin Takarsky, tailor, wife Esther, children Jennie, Rebecca, Samuel, Rose, Minnie, and Harry.",
    "image_file": "clippings/benjamin-esther-takarsky-1900-census-manhattan-pitt-st.jpg",
    "source_url": null
  },
  {
    "person_id": "esther_s",
    "name": "Esther (Silverman) Tokarsky",
    "publication": "1900 United States Federal Census",
    "date": "1900-06-01",
    "text_excerpt": "Esther Takarsky, wife of Benjamin, at 25 Pitt Street, Manhattan.",
    "image_file": "clippings/benjamin-esther-takarsky-1900-census-manhattan-pitt-st.jpg",
    "source_url": null
  },
  {
    "person_id": "rose_t",
    "name": "Rose Tokarsky",
    "publication": "1900 United States Federal Census",
    "date": "1900-06-01",
    "text_excerpt": "Rose Takarsky, daughter, born New York, at 25 Pitt Street, Manhattan.",
    "image_file": "clippings/benjamin-esther-takarsky-1900-census-manhattan-pitt-st.jpg",
    "source_url": null
  },
  {
    "person_id": "benjamin_t",
    "name": "Benjamin Tokarsky",
    "publication": "1920 United States Federal Census",
    "date": "1920-01-01",
    "text_excerpt": "2523 Curtis Street, Denver. Benjamin Lokarsky, second-hand clothing, with the household.",
    "image_file": "clippings/benjamin-ethel-lokarsky-tokarsky-1920-census-denver-curtis-st.jpg",
    "source_url": null
  },
  {
    "person_id": "esther_s",
    "name": "Esther (Silverman) Tokarsky",
    "publication": "1920 United States Federal Census",
    "date": "1920-01-01",
    "text_excerpt": "Tokarsky household at 2523 Curtis Street, Denver, 1920.",
    "image_file": "clippings/benjamin-ethel-lokarsky-tokarsky-1920-census-denver-curtis-st.jpg",
    "source_url": null
  },
  {
    "person_id": "benjamin_t",
    "name": "Benjamin Tokarsky",
    "publication": "BillionGraves, Mount Nebo",
    "date": "1927-04-16",
    "text_excerpt": "Benjamin Tokarsky, son of Baruch Bendit (Dov), died April 16, 1927, 15 Nisan 5687, age 62, plot 26-3-10.",
    "image_file": "clippings/benjamin-tokarsky-headstone-bg-178691650.jpeg",
    "source_url": "https://billiongraves.com/headstone/Benjamin-Tokarsky/178691650"
  },
  {
    "person_id": "esther_s",
    "name": "Esther (Silverman) Tokarsky",
    "publication": "BillionGraves, Mount Nebo",
    "date": "1940-04-13",
    "text_excerpt": "Esther Tokarsky, daughter of Rabbi Shmuel, died April 13, 1940, 4 Nisan 5700, age 74, plot 26-3-09.",
    "image_file": "clippings/esther-tokarsky-headstone-bg-178691008.jpeg",
    "source_url": "https://billiongraves.com/headstone/Esther-Tokarsky/178691008"
  },
  {
    "person_id": "esther_s",
    "name": "Esther (Silverman) Tokarsky",
    "publication": "JewishGen Online Worldwide Burial Registry",
    "date": "1940-04-13",
    "text_excerpt": "Esther Tokarsky burial record, Mount Nebo, plot 26-3-09.",
    "image_file": "clippings/esther-tokarsky-jowbr-bg-110197439.jpg",
    "source_url": null
  },
  {
    "person_id": "rose_t",
    "name": "Rose Tokarsky",
    "publication": "Intermountain Jewish News",
    "date": "1981-03-13",
    "text_excerpt": "Mrs. Rose Hoffman, born Brooklyn, New York, February 5, 1896, died March 2, 1981. Father Benjamin Tokarsky founded the old 24th Street Shul, later Beth Joseph.",
    "image_file": "clippings/rose-hoffman-obit-ijn-1981-03-13-viewer.png",
    "source_url": null
  },
  {
    "person_id": "rose_t",
    "name": "Rose Tokarsky",
    "publication": "BillionGraves, Mount Nebo",
    "date": "1981-03-02",
    "text_excerpt": "Rose Hoffman Tokarsky, February 5, 1896 to March 2, 1981.",
    "image_file": "clippings/rose-hoffman-tokarsky-headstone-bg-35120606.jpg",
    "source_url": "https://billiongraves.com/grave/Rose-Hoffman-Tokarsky/35120606"
  },
  {
    "person_id": "herschel_h",
    "name": "Herschel (Harry W.) Hoffman",
    "publication": "Intermountain Jewish News",
    "date": "1964-01-03",
    "text_excerpt": "Harry W. Hoffman, 71, of 5035 East Severn Place, died December 26. Wife Rose, daughter Mrs. Garson Barter, son Dr. Murray Hoffman.",
    "image_file": "clippings/harry-hoffman-deaths-ijn-1964-01-03-viewer.png",
    "source_url": null
  },
  {
    "person_id": "benjamin_t",
    "name": "Benjamin Tokarsky",
    "publication": "JewishGen Lomza Yizkor index",
    "date": "1957-01-01",
    "text_excerpt": "Tokarski, see Toker. Lomza Yizkor master name index, page 352.",
    "image_file": "clippings/C-tokarski-lomza-yizkor-index.png",
    "source_url": null
  },
  {
    "person_id": "herschel_h",
    "name": "Herschel (Harry W.) Hoffman",
    "publication": "JewishGen Ukraine revision lists",
    "date": "1919-01-01",
    "text_excerpt": "Gochrach search. Closest Volhynia hit: Goykhrakh Borukh son of Ios, Rovno, 1881 to 1919, beside Berezne.",
    "image_file": "clippings/B-gochrach-ukraine-revision-lists.png",
    "source_url": null
  },
  {
    "person_id": "max_kapstein",
    "name": "Max Kapstein",
    "publication": "JewishGen Berdichev revision lists",
    "date": "1897-01-01",
    "text_excerpt": "Berdichev revision lists include Kopshteyn Khaim Mordko son of Shmul Ios and Itsko son of Shmul, 1897, and Menis or Manis households.",
    "image_file": "clippings/E-kapstein-manes-berdichev-revision-lists.png",
    "source_url": null
  },
  {
    "person_id": "celia_c",
    "name": "Celia Cahners",
    "publication": "JewishGen Odessa revision lists",
    "date": "1857-01-01",
    "text_excerpt": "Odessa revision lists, 1857: Kapit, David son of Mordko, household.",
    "image_file": "clippings/E-kopit-odessa-revision-lists.png",
    "source_url": null
  },
  {
    "person_id": "frank_gw",
    "name": "Frank Greenwald",
    "publication": "Shepetovker Young Men's Association 45th Anniversary Banquet booklet",
    "date": "1957-12-31",
    "text_excerpt": "Compliments of Mr. and Mrs. FRANK GREENWALD, 7020 AMHERST AVENUE, St. Louis 5, Mo. PDF page 12 also carries St. Louis greetings from Mr. and Mrs. H. Kanter, Mr. and Mrs. Saul Hoffman, and Rev. and Mrs. S. Schor.",
    "image_file": "clippings/frank-greenwald-shepetovker-banquet-1957-12-31-p12.png",
    "source_url": "https://drive.google.com/file/d/1U-hLRgZR7OppQyeITAlZFdadUGVV3VGi/view"
  }
];

if (typeof module !== 'undefined') module.exports = { PEOPLE, COUPLES, CLIPPINGS };
