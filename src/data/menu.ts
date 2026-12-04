// Menú tomado de la carta digital de Barrio Campestre (sin precios).
// Para quitar o agregar un plato, edita estas listas.

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  /** Solo para picadas: número de personas que come el plato */
  serves?: number;
};

export type MenuCategory = { name: string; items: MenuItem[] };

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

type Raw = [name: string, description: string, image: string, serves?: number];

const cat = (name: string, rows: Raw[]): MenuCategory => ({
  name,
  items: rows.map(([n, d, i, serves]) => ({
    id: slug(n),
    name: n,
    description: d,
    image: i,
    category: name,
    serves,
  })),
});

/* ─────────────────────────── PLATOS ADULTOS ─────────────────────────── */

export const ADULT_MENU: MenuCategory[] = [
  cat("Picadas", [
    ["Picada del Barrio x2", "Jugosas chatas americanas, pechuga a la parrilla, chicharrón, chorizo, mazorca, morcilla, papa amarilla, maduro frito, arepa, cebollitas, guacamole y ají.", "https://images-mini.cluvi.com/KhSXJhq9yp/w_576_KhSXJhq9yp_w_768_lzkrybz7bt_p2033323.jpg", 2],
    ["Picada del Barrio x4", "Jugosas chatas americanas, pechuga a la parrilla, 300 g de costillas de cerdo, chicharrón, chorizo, mazorca, morcilla, papa amarilla, maduro frito, yuca frita, arepa, cebollitas, guacamole y ají.", "https://images.cluvi.com/cBMcSbxpVV/w_576_cBMcSbxpVV_p1198785.jpg", 4],
  ]),
  cat("De las brasas", [
    ["Sobrebarriga del Barrio", "Deliciosa sobrebarriga de 350 g, ternizada y asada al carbón con todo el sabor santandereano, acompañada de papa a la francesa o yuca y ensalada.", "https://images.cluvi.com/Uw5U1WDaan/w_576_Uw5U1WDaan_p1008428.jpg"],
    ["Tomahawk de cerdo", "Característico corte tomahawk asado a la parrilla, bañado con mantequilla clarificada de ajo rostizado, pepperoncini y romero. Acompañado de papas a la francesa y ensalada especial.", "https://images.cluvi.com/DRBzWuTHMg/w_576_DRBzWuTHMg_p1230410.jpg"],
    ["Bife Chorizo del Barrio", "Bife fileteado de 350 g en su punto bañado con chimichurri, acompañado con chorizo argentino, mazorca cotizada, papa a la francesa y ensalada.", "https://images.cluvi.com/qFUB6HT3zo/w_576_qFUB6HT3zo_p1220595.jpg"],
    ["Punta de Anca", "350 g de punta de anca asada a la parrilla, bañada con chimichurri, papa a la francesa y ensalada.", "https://images.cluvi.com/yyEgk0kD3M/w_576_yyEgk0kD3M_p1222357.jpg"],
    ["Lomo Salteado Campestre", "Exquisito lomo de 250 g salteado al estilo campestre con cebolla morada, tomate y salsa teriyaki, acompañado de arroz blanco de la casa, papa rústica y aguacate.", "https://images.cluvi.com/I5V4dmjsgX/w_576_I5V4dmjsgX_p1230400.jpg"],
    ["Filet Mignon", "300 g de lomo fino en medallones, bordeados de tocineta, napados en salsa de champiñones, acompañados de papa a la francesa y ensalada.", "https://images.cluvi.com/ApZlVvN6sL/w_576_ApZlVvN6sL_p1222381.jpg"],
    ["Baby Beef", "350 g de delicioso lomo fino asado a la parrilla, acompañado con papa a la francesa y ensalada.", "https://images.cluvi.com/sqRbIBhbmn/w_576_sqRbIBhbmn_p1224229.jpg"],
    ["Señor Churrasco", "Corte de 350 g asado a la parrilla, bañado con chimichurri, papa a la francesa y ensalada.", "https://images.cluvi.com/qMsXJrtpHe/w_576_qMsXJrtpHe_p1198718.jpg"],
    ["Lengua en Salsa Campestre", "Lengua de res en cocción lenta, bañada en salsa de hogo criollo (ligeramente picante) sobre puré de papa amarilla y tierra de arepa santandereana, crocante de chorizo, acompañada de chicharrones de mazorca.", "https://images.cluvi.com/eoI4lcAyt5/w_576_eoI4lcAyt5_p1198732.jpg"],
    ["Oreada de Cerdo", "Deliciosa carne semi oreada de cerdo al estilo campestre, acompañada de yuca al vapor y ensalada.", "https://images.cluvi.com/qvFGav9PE7/w_576_qvFGav9PE7_p1002781.jpg"],
    ["Codillo de Cerdo Ahumado en Salsa Cítrica", "Codillo de cerdo ahumado en madera de Jack Daniel's, napado en salsa cítrica y piña oro miel de Lebrija, reposado en puré de papa criolla al mejor estilo campestre.", "https://images.cluvi.com/dp8Yj1CShB/w_576_dp8Yj1CShB_p1198754.jpg"],
    ["Costillas de Cerdo", "400 g de costillas de cerdo bañadas en salsa BBQ, acompañadas de papa a la francesa y ensalada.", "https://images.cluvi.com/GupNbV4llX/w_576_GupNbV4llX_p1224273.jpg"],
    ["Punta de cerdo glaseada en BBQ de uchuva", "Jugosa punta de cerdo sellada a la parrilla y laqueada en salsa BBQ de uchuva, acompañada con papa a la francesa y ensalada.", "https://images.cluvi.com/52iINUWvUy/w_576_52iINUWvUy_p1222386.jpg"],
    ["Milanesa Napolitana de Pollo", "Milanesa de pollo apanada, bañada con salsa napolitana y salsa bechamel, gratinada con queso mozzarella y parmesano, acompañada con papas a la francesa y ensalada.", "https://images.cluvi.com/R8PHWDGKl8/w_576_R8PHWDGKl8_p1198798.jpg"],
    ["Pechuga Champion", "350 g de exquisita pechuga a la parrilla con salsa de champiñones, papa a la francesa y ensalada.", "https://images.cluvi.com/LFZVyHhL9W/w_576_LFZVyHhL9W_p1198816.jpg"],
    ["Pechuga a la Parrilla", "350 g de pechuga asada a la parrilla, acompañada con papa a la francesa y ensalada.", "https://images.cluvi.com/8EaxuJaIuP/w_576_8EaxuJaIuP_p1198810.jpg"],
    ["Milanesa de lomo fino", "250 g de lomo fino apanado, gratinado con queso mozzarella y parmesano, sobre un espejo de salsa napolitana artesanal y pesto de albahaca, con papas a la francesa y ensalada especial.", "https://images.cluvi.com/VheRUqYfit/w_576_VheRUqYfit_p1230324.jpg"],
  ]),
  cat("Del mar", [
    ["Robalillo Entero", "Fresco robalillo entero frito bañado en salsa de mariscos, acompañado con camarones, aros de calamar, almejas, arroz de coco y patacones.", "https://images.cluvi.com/nLXXYDOXbF/w_576_nLXXYDOXbF_whatsapp-image-2025-03-15-at-1-34-24-pm-1.jpeg"],
    ["Salmón en salsa de camarones", "Churrasco de salmón canadiense de 250 g perfectamente sellado, bañado en salsa beurre blanc con camarones frescos, acompañado de ensalada del Barrio y patacones.", "https://images.cluvi.com/bJqUlA4f45/w_576_bJqUlA4f45_p1211169-2.jpg"],
    ["Trucha Salmonada Gratinada", "Trucha salmonada marinada en provenzal, gratinada con queso mozzarella y camarones al ajillo, acompañada de puré de papa gratinado con parmesano y ensalada de la casa.", "https://images.cluvi.com/nZiVkRRpoj/w_576_nZiVkRRpoj_p1172841.jpg"],
    ["Bandeja Cartagenera", "Mojarra frita napada en salsa marinera de camarones, acompañada de patacones, arroz de coco y ensalada.", "https://images.cluvi.com/V5CLPB8YKo/w_576_V5CLPB8YKo_p1184468.jpg"],
    ["Mojarra", "Mojarra frita acompañada con patacón y ensalada de la casa.", "https://images.cluvi.com/S3SyaoyjNW/w_576_S3SyaoyjNW_p1199399.jpg"],
    ["Caldoso de mariscos al hierro", "Camarones, anillos de calamar, mejillones y cola de langostino salteados con mantequilla provenzal y chardonnay, sobre un cremoso arroz a base de bisque de mariscos y crema de coco, con tostadas de focaccia.", "https://images.cluvi.com/3445OekRoz/w_576_3445OekRoz_p1230251.jpg"],
    ["Robalo Andino", "Filete de robalo dorado al sartén, coronado con chimichurri de mango y piña, acompañado de tagliatelle en salsa de ají amarillo con parmesano y hierbas frescas.", "https://images.cluvi.com/bCg1h2wxJ2/w_576_bCg1h2wxJ2_p1230289.jpg"],
    ["Arroz del Barrio", "Arroz de mariscos con nuestro famoso chicharrón al barril, coronado con cebolla morada encurtida con Kola Román y puntos de alioli, acompañado de tostadas de focaccia.", "https://images.cluvi.com/zwMWOtMv2x/w_576_zwMWOtMv2x_p1230346.jpg"],
  ]),
  cat("Hamburguesas", [
    ["Hamburguesa Intercontinental", "Carne de res Angus de 160 g, carne de cerdo de 150 g, filete de pechuga de 125 g, tocineta premium ahumada con azúcar morena, pan artesanal, doble queso cheddar, mozzarella, lechuga, tomate y salsas. Con papas a la francesa.", "https://images.cluvi.com/BrRxLy9dOy/w_576_BrRxLy9dOy_p1006047.jpg"],
    ["Hamburguesa Doble Carne Especial", "Doble carne Angus a la parrilla de 160 g c/u, tocineta premium con azúcar morena, aros de cebolla apanados, pan artesanal, doble queso cheddar, lechuga, tomate y salsas. Con papas a la francesa.", "https://images.cluvi.com/QzLmkHI2fO/w_576_QzLmkHI2fO_p1006062.jpg"],
    ["Hamburguesa Messi", "Doble carne Angus de 160 g c/u, doble queso cheddar, reducción de Malbec y cebolla morada caramelizada, chorizo argentino con chimichurri, lechuga y tomate. Con papas a la francesa.", "https://images.cluvi.com/M1RTWKqFtW/w_576_M1RTWKqFtW_p1006022.jpg"],
    ["Wild Double Smash", "Doble carne smash de 90 g c/u sellada a la plancha, queso cheddar y mozzarella fundidos, pepinillos relish, mermelada artesanal de tocineta y salsa spicy de la casa en pan brioche.", "https://images.cluvi.com/d8AquYIKOM/w_576_d8AquYIKOM_p1006052.jpg"],
    ["Hamburguesa La Master", "Carne Angus de 160 g a la parrilla, pollo desmechado en salsa ahumada con piña oro miel, salsa de frutos rojos, tocineta crispy, cebolla crujiente, queso cheddar, lechuga y tomate. Con papas a la francesa.", "https://images.cluvi.com/zbBSBOSKq3/w_576_zbBSBOSKq3_p1006082.jpg"],
    ["Hamburguesa la Boluda", "Doble carne Angus a la parrilla, doble queso cheddar, chorizo de cerdo bañado en chimichurri, cebolla crocante, tomate, lechuga y pan brioche. Con papas a la francesa.", "https://images.cluvi.com/65bqSGNprW/w_576_65bqSGNprW_p1006074.jpg"],
    ["Hamburguesa Bacana", "Carne Angus a la parrilla de 160 g, pan artesanal, queso cheddar, pollo desmechado en salsa tártara, tocineta ahumada con azúcar morena, aros de cebolla apanados, lechuga, tomate y salsas. Con papas a la francesa.", "https://images.cluvi.com/K6gvvL3X5W/w_576_K6gvvL3X5W_p1006095.jpg"],
    ["Hamburguesa Crunch Chicken and Bacon", "Carne Angus de 160 g, crujiente pechuga de pollo apanada, tocineta premium con azúcar morena, aros de cebolla apanados, queso cheddar, lechuga, tomate y salsas. Con papas a la francesa.", "https://images.cluvi.com/STOeWfqOlG/w_576_STOeWfqOlG_p1006041.jpg"],
    ["Hamburguesa Barrio Campestre", "Carne Angus a la parrilla de 160 g, pan artesanal, queso cheddar, aros de cebolla apanados, tocineta ahumada con azúcar morena, lechuga, tomate y salsas. Con papas a la francesa.", "https://images.cluvi.com/99KdX9zP37/w_576_99KdX9zP37_p1006033.jpg"],
  ]),
  cat("Pizzas", [
    ["Pizza Barrio Campestre", "Costilla de cerdo ahumada, trocitos de chicharrón, pollo al barril, chorizo español, pimentón amarillo, queso grana padano, mozzarella, mozzarella de búfala, rúgula y BBQ.", "https://images.cluvi.com/gyyUcsisKj/w_576_gyyUcsisKj_p1195541.jpg"],
    ["Pizza Mixturas del Mar", "Cubos de salmón salteados en mantequilla, camarones al ajillo, pulpo, mozzarella de búfala, grana padano, mozzarella y aceite de oliva sobre salsa napolitana.", "https://images.cluvi.com/oz4imfM5Ay/w_576_oz4imfM5Ay_p1195543.jpg"],
    ["Pizza Parrillera", "Tiras de lomo fino marinadas en chimichurri, pechuga a la parrilla, tomate cherry confitado, cebolla morada, mozzarella, queso de búfala y grana padano sobre salsa napolitana.", "https://images.cluvi.com/AxZg670Q1w/w_576_AxZg670Q1w_p1195515.jpg"],
    ["Pizza Mr. Cuate", "Carne molida, maíz dulce, guacamole, maicitos, mix de pimentones, grana padano, mozzarella, mozzarella de búfala y cebolla crispy.", "https://images.cluvi.com/3cgn5Vp0xS/w_576_3cgn5Vp0xS_p1204753.jpg"],
    ["Pizza Kentucky", "Pollo a la parrilla, champiñón, tomate confitado, tocineta deshidratada, grana padano, mozzarella, queso de búfala, pesto y albahaca.", "https://images.cluvi.com/WYZo75EQI9/w_576_WYZo75EQI9_p1195504.jpg"],
    ["Pizza Barcelona", "Aceitunas negras, pepperoni, jamón york, pimentón amarillo, verde y rojo, grana padano, mozzarella, mozzarella de búfala y rúgula baby.", "https://images.cluvi.com/nfDVJrQuWj/w_576_nfDVJrQuWj_p1195485.jpg"],
    ["Pizza Margarita", "Albahaca, tomate cherry, grana padano, mozzarella, queso de búfala y pesto.", "https://images.cluvi.com/bgItmGKSFA/w_576_bgItmGKSFA_p1195497.jpg"],
    ["Pizza Hawaiana", "Jamón york, piña confitada, albahaca, tocineta, grana padano, mozzarella y mozzarella de búfala.", "https://images.cluvi.com/8qlo449Kyh/w_576_8qlo449Kyh_p1195523.jpg"],
    ["Pizza Camaronera", "Camarones salteados en mantequilla cítrica, ajo y vino blanco, mozzarella, queso de búfala y grana padano.", "https://images.cluvi.com/0VhTQQZ26c/w_576_0VhTQQZ26c_p1230301.jpg"],
    ["Crunch Chicken Pizza", "Masa madre, salsa napolitana, mozzarella, chorizo argentino, milanesa de pollo, pimentones amarillos y cebolla crunch, con toques de mayo-sriracha.", "https://images.cluvi.com/46Tod1r0sO/w_576_46Tod1r0sO_p1006568.jpg"],
    ["Lebri York Pizza", "Masa madre, salsa napolitana, mozzarella, tiras de pechuga asada al carbón, piña caramelizada, plumas de cebolla y salsa barbacoa de la casa.", "https://images.cluvi.com/CHsJslpeIp/w_576_CHsJslpeIp_p1006575.jpg"],
    ["Pizza Mediterránea de carnes", "Masa madre, salsa napolitana, mozzarella, pepperoni italiano, chorizo artesanal y tomate cherry confitado, con un toque de miel de maple.", "https://images.cluvi.com/34aWKxdtAM/w_576_34aWKxdtAM_p1006581.jpg"],
  ]),
  cat("Pastas", [
    ["Carbonara de Salmón", "Tagliatelle en cremosa salsa carbonara con tocineta crocante, salmón salteado con mantequilla y reducción de aceto balsámico y láminas de salmón curado. Con grana padano y tostadas de focaccia.", "https://images.cluvi.com/IRURIjWi3L/w_576_IRURIjWi3L_p1230318.jpg"],
    ["Pasta de Salmón", "Spaghetti artesanal con trozos de salmón canadiense y salsa beurre blanc, con queso parmesano, acompañado de focaccia.", "https://images.cluvi.com/c3vBIjxzGU/w_576_c3vBIjxzGU_p1211185-2.jpg"],
    ["Lasagna Mixta", "Láminas de pasta rellenas de ragú de res, pollo a la cacciatore, jamón york, tocineta ahumada, salsa napolitana y bechamel, gratinada con mozzarella y parmesano. Con focaccia artesanal.", "https://images.cluvi.com/mZrIo6AVm6/w_576_mZrIo6AVm6_p1180970.jpg"],
    ["Lasagna Bolognesa", "Láminas de pasta rellenas de ragú de res, jamón york, tocineta ahumada, salsa napolitana y bechamel, gratinada con mozzarella y parmesano. Con focaccia artesanal.", "https://images.cluvi.com/7La9WZByfm/w_576_7La9WZByfm_lasana.jpeg"],
  ]),
];

/* ─────────────────────────── MENÚ INFANTIL ─────────────────────────── */

export const KIDS_MENU: MenuCategory[] = [
  cat("Menú infantil", [
    ["Cajita Feliz del Barrio", "Mini hamburguesa de 90 g con queso cheddar o nuggets de pechuga apanada, con papas a la francesa, jugo Hit de 200 ml y una dulce sorpresa.", "https://images.cluvi.com/snAcvmf2nG/w_576_snAcvmf2nG_p1224297.jpg"],
    ["Delicias de Pollo", "Deliciosos nuggets de pollo acompañados de papas a la francesa.", "https://images.cluvi.com/z2Zmqhvjho/w_576_z2Zmqhvjho_p1224305.jpg"],
    ["Mini pasta a la Carbonara", "Spaghetti en salsa bechamel, tocineta y queso parmesano, acompañado de pan francés.", "https://images-mini.cluvi.com/9R8nvHfObQ/w_576_9R8nvHfObQ_p1073154.jpg"],
    ["Mini pasta a la Bolognesa", "Spaghetti en salsa bolognesa y queso parmesano, acompañado de pan francés.", "https://images-mini.cluvi.com/GTAT062iGO/w_576_GTAT062iGO_p1073151.jpg"],
    ["Crema de maíz dulce con pollo", "Crema de maíz dulce con cubos de pollo salteado y queso parmesano.", "https://images.cluvi.com/HDOlEHH8Yb/w_576_HDOlEHH8Yb_p1184501.jpg"],
  ]),
];

/* ─────────────────────────── BEBIDAS (sin alcohol) ─────────────────────────── */

export const DRINKS: MenuCategory[] = [
  cat("Jugos y limonadas", [
    ["Jugo de Fresa", "Jugo natural.", "https://images-mini.cluvi.com/C7QxfCEKzR/w_576_C7QxfCEKzR_p1156928.jpg"],
    ["Maracumango", "Jugo natural de maracuyá y mango.", "https://images-mini.cluvi.com/oZJBtxuEBk/w_576_oZJBtxuEBk_p1156926.jpg"],
    ["Limonada Natural", "Limonada clásica.", "https://images-mini.cluvi.com/pYSELIdrg1/w_576_pYSELIdrg1_p1156906.jpg"],
    ["Limonada de Hierbabuena", "Limonada con hierbabuena fresca.", "https://images-mini.cluvi.com/UJUbJSclCJ/w_576_UJUbJSclCJ_p1156907.jpg"],
    ["Limonada de Coco", "Limonada cremosa de coco.", "https://images-mini.cluvi.com/Zc8vx7PJ9y/w_576_Zc8vx7PJ9y_p1156908.jpg"],
    ["Limonada Cerezada", "Limonada con cereza.", "https://images-mini.cluvi.com/UMODXWVzZJ/w_576_UMODXWVzZJ_p1156929.jpg"],
    ["Mandarinada", "Bebida natural de mandarina.", "https://images-mini.cluvi.com/EFMcp9JTcA/w_576_EFMcp9JTcA_p1156925.jpg"],
    ["Naranjada", "Bebida natural de naranja.", "https://images-mini.cluvi.com/4p9ryHxUJl/w_576_4p9ryHxUJl_p1156924.jpg"],
  ]),
  cat("Mocktails (sin alcohol)", [
    ["Lunaria", "Lulo y cardamomo, zumo de limón, lychee y soda de uva blanca y romero.", "https://images.cluvi.com/ux7ri01NE8/w_576_ux7ri01NE8_p1002741.jpg"],
    ["Alegría del Barrio", "Almíbar de lulo y cardamomo, cereza, zumo de limón y Hatsu frambuesa-rosas.", "https://images.cluvi.com/CkdghLRpMh/w_576_CkdghLRpMh_p1219558.jpg"],
    ["Jamaica Fresh", "Almíbar de flor de jamaica, lychee, zumo de limón y soda.", "https://images-mini.cluvi.com/38Rq9VZvfm/w_576_38Rq9VZvfm_whatsapp-image-2023-09-10-at-7-39-56-pm-1.jpeg"],
    ["Sandía Tropical", "Almíbar de sandía, zumo de limón y Hatsu sandía-albahaca.", "https://images.cluvi.com/XZw8cLBxDu/w_576_XZw8cLBxDu_p1219564.jpg"],
    ["Golden Mint", "Frutos amarillos, zumo de limón y Hatsu limón-hierbabuena.", "https://images.cluvi.com/WML3xpKGfG/w_576_WML3xpKGfG_p1219555.jpg"],
    ["Tamarindo del Barrio", "Almíbar de tamarindo, mix de cítricos y soda.", "https://images.cluvi.com/jVXlsNIONY/w_576_jVXlsNIONY_whatsapp-image-2025-03-08-at-11-31-16-1.jpeg"],
  ]),
  cat("Gaseosas, aguas y sodas", [
    ["Gaseosa personal (400 ml)", "Pregunta en la mesa por los sabores disponibles.", "https://images.cluvi.com/24h3NGdkZ3/w_576_24h3NGdkZ3_blue-400ml-pet.png"],
    ["Té Hatsu", "Té frío.", "https://images.cluvi.com/uGsQyKc1Qd/w_576_uGsQyKc1Qd_470-te-hatsu.png"],
    ["Soda Hatsu", "Soda saborizada.", "https://images.cluvi.com/JRhyYh44wr/w_576_JRhyYh44wr_soda-hatsu.jpg"],
    ["Agua Hatsu (600 ml)", "Agua sin gas.", "https://images.cluvi.com/pNrF4ZUqgA/w_576_pNrF4ZUqgA_productos-sitio-web_62.png"],
    ["Agua con gas Hatsu (600 ml)", "Agua con gas.", "https://images.cluvi.com/0u0rakjddR/w_576_0u0rakjddR_productos-sitio-web_58.png"],
    ["Soda Bretaña", "Soda.", "https://images.cluvi.com/H00jlzYAGF/w_576_H00jlzYAGF_bretana-300-ml.png"],
    ["Ginger Canada Dry", "Ginger ale.", "https://images.cluvi.com/MtyEsvWUYI/w_576_MtyEsvWUYI_canada-dry-300ml-friopack.png"],
  ]),
];

export const allItems = (menu: MenuCategory[]) => menu.flatMap((c) => c.items);
