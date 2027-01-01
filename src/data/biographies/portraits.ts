export interface BiographyPortraitInfo {
  imageUrl: string;
  credit: string;
}

/**
 * Verified free portraits from Wikipedia / Wikimedia Commons (250px compressed thumbnails).
 * Biographies without a verified Wikimedia Commons portrait of that exact person are
 * intentionally omitted so the UI displays a clean initials avatar instead of guessing.
 */
export const BIOGRAPHY_PORTRAITS: Record<string, BiographyPortraitInfo> = {
  'nnamdi-azikiwe': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Zik_of_Africa.webp/250px-Zik_of_Africa.webp',
    credit: 'Satilijay · Wikimedia Commons (CC0)',
  },
  'chinua-achebe': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Chinua_Achebe%2C_1966.jpg/250px-Chinua_Achebe%2C_1966.jpg',
    credit: 'Carlo Bavagnoli · Wikimedia Commons (Public domain)',
  },
  'philip-emeagwali': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Philip_Emeagwali_with_scribbled_Exxon-Mobil_equations.jpg/250px-Philip_Emeagwali_with_scribbled_Exxon-Mobil_equations.jpg',
    credit: 'InfoATemeagwaliDOTcom · Wikimedia Commons (CC BY-SA 3.0)',
  },
  'wole-soyinka': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Wole_Soyinka_in_2018_%283x4_cropped%29.jpg/250px-Wole_Soyinka_in_2018_%283x4_cropped%29.jpg',
    credit: 'Frankie Fouganthin · Wikimedia Commons (CC BY-SA 4.0)',
  },
  'funmilayo-ransome-kuti': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/70_year_old_Funmilayo_Ransome-Kuti_on_her_birthday.png/250px-70_year_old_Funmilayo_Ransome-Kuti_on_her_birthday.png',
    credit: 'UNESCO · Wikimedia Commons (CC BY-SA 3.0)',
  },
  'obafemi-awolowo': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Obafemi_Awolowo.jpg/250px-Obafemi_Awolowo.jpg',
    credit: 'Eliot Elisofon · Wikimedia Commons (Public domain)',
  },
  'ahmadu-bello': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Sir_Ahmadu_Bello_%281959%29.jpg/250px-Sir_Ahmadu_Bello_%281959%29.jpg',
    credit: 'Eliot Elisofon · Wikimedia Commons (Public domain)',
  },
  'abubakar-tafawa-balewa': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Tafawa_Balewa_in_office_02.jpg/250px-Tafawa_Balewa_in_office_02.jpg',
    credit: 'Eliot Elisofon · Wikimedia Commons (Public domain)',
  },
  'ngozi-okonjo-iweala': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Ngozi_Okonjo-Iweala_takes_over_as_new_WTO_Director-General%2C_1_March_2021_%2850993534756%29_%28cropped%29.jpg/250px-Ngozi_Okonjo-Iweala_takes_over_as_new_WTO_Director-General%2C_1_March_2021_%2850993534756%29_%28cropped%29.jpg',
    credit: 'World Trade Organization · Wikimedia Commons (CC BY-SA 2.0)',
  },
  'chimamanda-ngozi-adichie': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Chimamanda_Ngozi_Adichie_1110805.jpg/250px-Chimamanda_Ngozi_Adichie_1110805.jpg',
    credit: 'Sizzlipedia · Wikimedia Commons (CC BY-SA 4.0)',
  },
  'gani-fawehinmi': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Gani_Fawehinmi.jpg',
    credit: 'Premium Times · Wikimedia Commons (CC BY-SA 4.0)',
  },
  'herbert-macaulay': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/04/Herbert_Macaulay_portrait.jpg',
    credit: 'Wikimedia Commons (Public domain)',
  },
  'margaret-ekpo': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Margaret_ekpo.jpg/250px-Margaret_ekpo.jpg',
    credit: 'Fduriez · Wikimedia Commons (CC BY-SA 4.0)',
  },
  'grace-alele-williams': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Professor_Grace_Alele-Williams_%28First_Female_Vice_Chancellor%29.jpg/250px-Professor_Grace_Alele-Williams_%28First_Female_Vice_Chancellor%29.jpg',
    credit: 'Wikimedia Commons (CC0)',
  },
  'buchi-emecheta': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Buchi_Emecheta_%28dust_jacket_of_The_Slave_Girl%2C_1977%29.jpg/250px-Buchi_Emecheta_%28dust_jacket_of_The_Slave_Girl%2C_1977%29.jpg',
    credit: 'Wikimedia Commons (Public domain)',
  },
  'ben-enwonwu': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Ben_Enonwu_working_on_a_sculpture_of_Ann_Gerrard_%281957%29_%28cropped%29.jpg/250px-Ben_Enonwu_working_on_a_sculpture_of_Ann_Gerrard_%281957%29_%28cropped%29.jpg',
    credit: 'Wikimedia Commons (Public domain)',
  },
  'alex-ekwueme': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Alex_Ekwueme_DF-SC-83-01329_%28cropped%29.jpg/250px-Alex_Ekwueme_DF-SC-83-01329_%28cropped%29.jpg',
    credit: 'Montgomery · Wikimedia Commons (Public domain)',
  },
  'tai-solarin': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Thai_Solarin_1962.jpg/250px-Thai_Solarin_1962.jpg',
    credit: 'David Eldan · Wikimedia Commons (Public domain)',
  },
  'samuel-ajayi-crowther': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Bishop_Samuel_Ajayi_Crowther_1867.png/250px-Bishop_Samuel_Ajayi_Crowther_1867.png',
    credit: 'Wikimedia Commons (Public domain)',
  },
  'king-jaja-opobo': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Jaja_of_Opobo.jpg/250px-Jaja_of_Opobo.jpg',
    credit: 'Wikimedia Commons (Public domain)',
  },
  'olaudah-equiano': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Olaudah_Equiano_-_Project_Gutenberg_eText_15399_%28cropped%29.png/250px-Olaudah_Equiano_-_Project_Gutenberg_eText_15399_%28cropped%29.png',
    credit: 'Wikimedia Commons (Public domain)',
  },
  'kwame-nkrumah': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Kwame_Nkrumah_Portrait_in_Colour%2C_The_National_Archives_UK.jpg/250px-Kwame_Nkrumah_Portrait_in_Colour%2C_The_National_Archives_UK.jpg',
    credit: 'The National Archives UK · Wikimedia Commons (OGL v1.0)',
  },
  'nelson-mandela': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Nelson_Mandela_1994.jpg/250px-Nelson_Mandela_1994.jpg',
    credit: 'Kingkongphoto · Wikimedia Commons (CC BY-SA 2.0)',
  },
  'wangari-maathai': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Wangari_Maathai_in_2001.jpg/250px-Wangari_Maathai_in_2001.jpg',
    credit: 'Wikimedia Commons (CC BY-SA 2.0)',
  },
  'desmond-tutu': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Archbishop-Tutu-medium.jpg/250px-Archbishop-Tutu-medium.jpg',
    credit: 'Benny Gool · Wikimedia Commons (Public domain)',
  },
  'kofi-annan': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Kofi_Annan_%282018%29.jpg/250px-Kofi_Annan_%282018%29.jpg',
    credit: 'Hecker / MSC · Wikimedia Commons (CC BY 3.0)',
  },
  'julius-nyerere': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/President_Nyerere_van_Tanzania%2C_koppen%2C_Bestanddeelnr_928-2879_%28cropped%29.jpg/250px-President_Nyerere_van_Tanzania%2C_koppen%2C_Bestanddeelnr_928-2879_%28cropped%29.jpg',
    credit: 'Rob Mieremet / Anefo · Wikimedia Commons (CC0)',
  },
  'ellen-johnson-sirleaf': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Ellen_Johnson-Sirleaf_%282022%29_%28cropped%29.jpg/250px-Ellen_Johnson-Sirleaf_%282022%29_%28cropped%29.jpg',
    credit: 'PMO Barbados · Wikimedia Commons (Public domain)',
  },
  'thomas-sankara': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Thomas_Sankara_in_Harlem_%281984%29.png/250px-Thomas_Sankara_in_Harlem_%281984%29.png',
    credit: 'The Militant / Ernest Harsch · Wikimedia Commons (Public domain)',
  },
  'patrice-lumumba': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/PatriceLumumba1960.jpg/250px-PatriceLumumba1960.jpg',
    credit: 'Harry Pot / Anefo · Wikimedia Commons (CC BY 4.0)',
  },
  'haile-selassie': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Haile_Selassie_in_full_dress_%283x4_cropped%29.jpg/250px-Haile_Selassie_in_full_dress_%283x4_cropped%29.jpg',
    credit: 'Wikimedia Commons (Public domain)',
  },
  'miriam-makeba': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Miriam_makeba_01.jpg/250px-Miriam_makeba_01.jpg',
    credit: 'Paul Weinberg · Wikimedia Commons (CC BY-SA 3.0)',
  },
  'steve-biko': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Steve_Biko_on_Flyer_for_Steve_Biko_Memorial_at_the_Carver_Cultural_Center.jpg/250px-Steve_Biko_on_Flyer_for_Steve_Biko_Memorial_at_the_Carver_Cultural_Center.jpg',
    credit: 'Cape Argus · Wikimedia Commons (Public domain)',
  },
  'leopold-sedar-senghor': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/UNESCO_History%2C_Visite_de_S._Exc._M._L%C3%A9opold_Sedar_Senghor%2C_Pr%C3%A9sident_de_la_R%C3%A9publique_du_S%C3%A9n%C3%A9gal_-_UNESCO_-_PHOTO0000002688_0001_%28cropped%29.tiff/lossy-page1-250px-UNESCO_History%2C_Visite_de_S._Exc._M._L%C3%A9opold_Sedar_Senghor%2C_Pr%C3%A9sident_de_la_R%C3%A9publique_du_S%C3%A9n%C3%A9gal_-_UNESCO_-_PHOTO0000002688_0001_%28cropped%29.tiff.jpg',
    credit: 'Dominique Roger / UNESCO · Wikimedia Commons (CC BY-SA 3.0)',
  },
  'ngugi-wa-thiongo': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Ngugi_wa_Thiong%27o_-_Festivaletteratura_2012.JPG/250px-Ngugi_wa_Thiong%27o_-_Festivaletteratura_2012.JPG',
    credit: 'Niccolò Caranti · Wikimedia Commons (CC BY-SA 3.0)',
  },
  'jomo-kenyatta': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Jomo_Kenyatta_%28cropped%29_in_June_15th%2C_1966.jpg/250px-Jomo_Kenyatta_%28cropped%29_in_June_15th%2C_1966.jpg',
    credit: 'Pridan Moshe · Wikimedia Commons (Public domain)',
  },
  'samora-machel': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Samora_Moises_Machel_detail_DF-SC-88-01383.jpg/250px-Samora_Moises_Machel_detail_DF-SC-88-01383.jpg',
    credit: 'Wikimedia Commons (Public domain)',
  },
  'amilcar-cabral': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Cabral_2.png/250px-Cabral_2.png',
    credit: 'Wikimedia Commons (Public domain)',
  },
  'agostinho-neto': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/President_MPLA%2C_heer_Neto_door_Den_Uyl_ontvangen_premier_Den_Uyl_en_A_Neto_%28r%29%2C_Bestanddeelnr_927-8518_%28cropped%29.jpg/250px-President_MPLA%2C_heer_Neto_door_Den_Uyl_ontvangen_premier_Den_Uyl_en_A_Neto_%28r%29%2C_Bestanddeelnr_927-8518_%28cropped%29.jpg',
    credit: 'Rob Mieremet / Anefo · Wikimedia Commons (CC0)',
  },
  'albert-luthuli': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Albert_Lutuli_Anefo.jpg/250px-Albert_Lutuli_Anefo.jpg',
    credit: 'Wikimedia Commons (CC0)',
  },
  'graca-machel': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Madame_Graca_Machel.jpg/250px-Madame_Graca_Machel.jpg',
    credit: 'Wikimedia Commons (Public domain)',
  },
  'leymah-gbowee': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Leymah_Gbowee_no_Fronteiras_do_Pensamento_Porto_Alegre_2013_%289730602149%29_%28cropped%29.jpg/250px-Leymah_Gbowee_no_Fronteiras_do_Pensamento_Porto_Alegre_2013_%289730602149%29_%28cropped%29.jpg',
    credit: 'Fronteiras do Pensamento · Wikimedia Commons (CC BY-SA 2.0)',
  },
  'denis-mukwege': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Denis_Mukwege_2018.jpg/250px-Denis_Mukwege_2018.jpg',
    credit: 'Foreign and Commonwealth Office · Wikimedia Commons (CC BY 2.0)',
  },
  'cheikh-anta-diop': {
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/8/83/Cheikh_Anta_Diop%2C_late_1940s.jpg',
    credit: 'Wikimedia Commons (Public domain)',
  },
  'mansa-musa': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Catalan_Atlas_BNF_Sheet_6_Mansa_Musa_%28cropped%29.jpg/250px-Catalan_Atlas_BNF_Sheet_6_Mansa_Musa_%28cropped%29.jpg',
    credit: 'Abraham Cresques (c. 1375) · Wikimedia Commons (Public domain)',
  },
  'queen-nzinga': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Ann_Zingha.jpg/250px-Ann_Zingha.jpg',
    credit: 'Achille Devéria · Wikimedia Commons (Public domain)',
  },
  'shaka-zulu': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/KingShaka.jpg/250px-KingShaka.jpg',
    credit: 'James King · Wikimedia Commons (Public domain)',
  },
  'robert-sobukwe': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Robert_Sobukwe_%26_Benjamin_Pogrund_%28cropped%29.jpg/250px-Robert_Sobukwe_%26_Benjamin_Pogrund_%28cropped%29.jpg',
    credit: 'Wikimedia Commons (Public domain)',
  },
  'amina-j-mohammed': {
    imageUrl:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/UN_Deputy_Secretary_General_Amina_J._Mohammed_%283x4_cropped%29.jpg/250px-UN_Deputy_Secretary_General_Amina_J._Mohammed_%283x4_cropped%29.jpg',
    credit: 'U.S. Department of State · Wikimedia Commons (Public domain)',
  },
  'frank-igbojindu': {
    imageUrl: '/assets/aistudio/dr-frank-igbojindu.jpg',
    credit: 'Photo provided by WisdomLearn',
  },
  'gbede-el-sino-senenge': {
    imageUrl: '/assets/aistudio/gbede-el-sino.jpg',
    credit: 'Photo provided by WisdomLearn',
  },
};
