import Category from '../models/category';
import Meal from '../models/meal';

export const CATEGORIES = [
  new Category('c1', 'Criolla', '#E91E63', 'restaurant'),          // Rosa vibrante
  new Category('c2', 'Rápido & Fácil', '#FF5722', 'flash'),       // Naranja rojizo intenso
  new Category('c3', 'Sopas', '#FF9800', 'water'),                // Naranja cálido
  new Category('c4', 'Marina', '#FFC107', 'fish'),                // Amarillo dorado
  new Category('c5', 'Light & Saludable', '#2196F3', 'leaf'),     // Azul brillante
  new Category('c6', 'Exótica', '#4CAF50', 'globe'),              // Verde vibrante
  new Category('c7', 'Desayuno', '#00BCD4', 'sunny'),             // Cian brillante
  new Category('c8', 'Chifa', '#8BC34A', 'restaurant-outline'),   // Verde lima
  new Category('c9', 'Postres', '#E040FB', 'ice-cream'),          // Púrpura vibrante
  new Category('c10', 'Tradicional', '#00ACC1', 'flag')           // Turquesa profundo
];

export const MEALS = [
  new Meal(
    'm1',
    ['c1', 'c10'],
    'Lomo Saltado',
    'pricey',
    'simple',
    'https://images.pexels.com/photos/28503590/pexels-photo-28503590.jpeg',
    30,
    [
      '500g de Lomo de Res',
      '2 Cebollas rojas',
      '3 Tomates',
      '1 Ají amarillo',
      'Papas fritas',
      'Arroz blanco',
      'Salsa de soja',
      'Vinagre',
      'Comino',
      'Cilantro'
    ],
    [
      'Cortar el lomo en tiras y sazonar con sal, pimienta y comino.',
      'Cortar las cebollas en gajos y los tomates en tiras.',
      'Freír las papas y reservar.',
      'Saltear la carne a fuego alto hasta dorar.',
      'Agregar la cebolla, tomate y ají amarillo.',
      'Añadir salsa de soja y vinagre.',
      'Incorporar las papas fritas y mezclar.',
      'Servir con arroz blanco y decorar con cilantro.'
    ],
    false,
    false,
    false,
    true
  ),

  new Meal(
    'm2',
    ['c4', 'c10'],
    'Ceviche',
    'affordable',
    'simple',
    'https://images.pexels.com/photos/31495670/pexels-photo-31495670.jpeg',
    25,
    [
      '500g de Pescado fresco (corvina o lenguado)',
      '12 Limones',
      '1 Cebolla roja',
      '1 Ají limo',
      'Cilantro',
      'Sal',
      'Pimienta',
      'Camote cocido',
      'Choclo desgranado',
      'Cancha serrana'
    ],
    [
      'Cortar el pescado en cubos pequeños.',
      'Exprimir los limones y reservar el jugo.',
      'Cortar la cebolla en juliana fina.',
      'Picar el ají limo y el cilantro.',
      'Mezclar el pescado con sal y agregar el jugo de limón.',
      'Dejar reposar 3-5 minutos.',
      'Agregar la cebolla, ají y cilantro.',
      'Servir con camote, choclo y cancha.'
    ],
    false,
    true,
    false,
    true
  ),

  new Meal(
    'm3',
    ['c1', 'c10'],
    'Ají de Gallina',
    'affordable',
    'challenging',
    'https://www.gourmet.cl/wp-content/uploads/2016/09/Aji-gallina.jpg',
    50,
    [
      '1 Pechuga de Pollo',
      '6 Ajíes amarillos',
      '1 Cebolla',
      '3 dientes de Ajo',
      '200g de Pan de molde',
      '1 taza de Leche evaporada',
      'Queso parmesano',
      'Nueces',
      'Aceitunas',
      'Papas amarillas',
      'Huevos duros',
      'Arroz blanco'
    ],
    [
      'Cocinar y desmenuzar el pollo.',
      'Licuar los ajíes amarillos con la cebolla, ajo y pan remojado en leche.',
      'Freír la pasta de ají en aceite.',
      'Agregar el pollo desmenuzado.',
      'Añadir leche evaporada y queso parmesano rallado.',
      'Cocinar hasta obtener una consistencia cremosa.',
      'Servir sobre papas amarillas con arroz, huevo duro, aceitunas y nueces.'
    ],
    false,
    false,
    false,
    true
  ),

  new Meal(
    'm4',
    ['c8', 'c2'],
    'Arroz Chaufa',
    'affordable',
    'simple',
    'https://images.pexels.com/photos/17025344/pexels-photo-17025344.jpeg',
    25,
    [
      '3 tazas de Arroz blanco cocido (del día anterior)',
      '200g de Pollo',
      '2 Huevos',
      '1 Cebolla china',
      '1 Pimiento rojo',
      'Salsa de soja',
      'Kion rallado',
      'Aceite de ajonjolí',
      'Cebolla china picada'
    ],
    [
      'Cortar el pollo en cubos pequeños y saltear.',
      'Hacer tortilla con los huevos y cortar en tiras.',
      'Saltear la cebolla china y pimiento a fuego alto.',
      'Agregar el arroz y separar los granos.',
      'Añadir salsa de soja, kion y aceite de ajonjolí.',
      'Incorporar el pollo y la tortilla.',
      'Saltear todo junto y servir caliente decorado con cebolla china.'
    ],
    false,
    false,
    false,
    true
  ),

  new Meal(
    'm5',
    ['c3', 'c10'],
    'Sopa Seca Chinchana',
    'affordable',
    'simple',
    'https://recetasperuanas.pe/wp-content/uploads/2025/04/Carapulcra-con-Sopa-Seca.webp',
    40,
    [
      '500g de Tallarines',
      '500g de Pollo',
      '1 Cebolla roja',
      '3 Tomates',
      '2 Ajíes amarillos',
      'Achiote',
      'Albahaca',
      'Queso parmesano',
      'Especias'
    ],
    [
      'Cocinar el pollo con especias.',
      'Licuar los ajíes amarillos con los tomates.',
      'Freír la cebolla con achiote.',
      'Agregar la salsa de ají y tomate.',
      'Añadir el pollo en presas.',
      'Cocinar los tallarines y mezclar con la salsa.',
      'Agregar albahaca fresca.',
      'Servir con queso parmesano rallado.'
    ],
    false,
    false,
    false,
    true
  ),

  new Meal(
    'm6',
    ['c3', 'c10'],
    'Caldo de Gallina',
    'pricey',
    'challenging',
    'https://piscomagazine.com/wp-content/uploads/2023/02/caldo-de-gallina.jpg',
    90,
    [
      '1 Gallina',
      '4 Papas amarillas',
      '200g de Fideos',
      '2 Huevos',
      '1 Cebolla',
      '2 dientes de Ajo',
      'Apio',
      'Kion',
      'Hierbabuena',
      'Cebolla china',
      'Limón'
    ],
    [
      'Cocinar la gallina con cebolla, ajo, apio y kion por 1 hora.',
      'Retirar la gallina y desmenuzar.',
      'Colar el caldo.',
      'Cocinar las papas en el caldo.',
      'Agregar los fideos y cocinar.',
      'Hervir los huevos.',
      'Servir el caldo con la gallina desmenuzada, papa, fideos y huevo.',
      'Decorar con hierbabuena, cebolla china y limón.'
    ],
    false,
    false,
    false,
    true
  ),

  new Meal(
    'm7',
    ['c7', 'c2'],
    'Tamales',
    'affordable',
    'challenging',
    'https://lacuevadedominguez.net.pe/wp-content/uploads/2019/02/tamales3.jpg',
    120,
    [
      '1 kg de Maíz molido',
      '500g de Carne de cerdo',
      '2 Ajíes amarillos',
      '1 Cebolla',
      'Aceitunas',
      'Huevos duros',
      'Manteca',
      'Ají panca',
      'Hojas de plátano',
      'Pabilo'
    ],
    [
      'Preparar el aderezo con cebolla, ají amarillo y ají panca.',
      'Cocinar la carne en el aderezo.',
      'Mezclar el maíz molido con manteca y caldo.',
      'Cortar las hojas de plátano en rectángulos.',
      'Extender la masa en la hoja, agregar relleno, aceituna y huevo.',
      'Envolver y amarrar con pabilo.',
      'Cocinar al vapor por 2 horas.',
      'Servir caliente.'
    ],
    false,
    false,
    false,
    false
  ),

  new Meal(
    'm8',
    ['c1', 'c10'],
    'Causa Limeña',
    'affordable',
    'simple',
    'https://static.bainet.es/clip/452a8f7c-17f1-43d0-9f71-3bfd967266c7_4-3-aspect-ratio_1600w_1000164.webp',
    35,
    [
      '1 kg de Papa amarilla',
      '3 Ajíes amarillos',
      'Limón',
      'Aceite',
      '1 lata de Atún',
      'Mayonesa',
      'Palta',
      'Huevos duros',
      'Aceitunas',
      'Tomate'
    ],
    [
      'Cocinar y hacer puré de papas amarillas.',
      'Mezclar con ají amarillo licuado, limón y aceite.',
      'Preparar el relleno con atún y mayonesa.',
      'En un molde, colocar una capa de masa de papa.',
      'Agregar el relleno de atún.',
      'Cubrir con otra capa de masa.',
      'Refrigerar por 30 minutos.',
      'Decorar con palta, huevo, aceitunas y tomate.'
    ],
    false,
    true,
    false,
    true
  ),

  new Meal(
    'm9',
    ['c9', 'c10'],
    'Suspiro Limeño',
    'affordable',
    'simple',
    'https://chipabythedozen.com/wp-content/uploads/2019/01/IMG_6101-768x512.jpg',
    60,
    [
      '1 lata de Leche condensada',
      '1 lata de Leche evaporada',
      '4 Yemas de huevo',
      'Esencia de vainilla',
      '4 Claras de huevo',
      '1 taza de Azúcar',
      'Oporto',
      'Canela en polvo'
    ],
    [
      'Cocinar la leche condensada, evaporada y yemas a fuego bajo.',
      'Revolver constantemente hasta espesar (manjar blanco).',
      'Agregar vainilla y dejar enfriar.',
      'Batir las claras a punto de nieve.',
      'Preparar almíbar con azúcar y Oporto.',
      'Agregar el almíbar a las claras sin dejar de batir (merengue italiano).',
      'Servir el manjar en copas y cubrir con el merengue.',
      'Espolvorear con canela.'
    ],
    true,
    false,
    true,
    false
  ),

  new Meal(
    'm10',
    ['c4', 'c5'],
    'Tiradito',
    'luxurious',
    'simple',
    'https://www.cucinare.tv/wp-content/uploads/2018/11/18-11-23-Tiradito.jpg',
    20,
    [
      '400g de Pescado fresco',
      '8 Limones',
      '2 Ajíes amarillos',
      '1 diente de Ajo',
      'Kion',
      'Aceite de oliva',
      'Sal',
      'Cilantro',
      'Cebolla china'
    ],
    [
      'Cortar el pescado en láminas finas.',
      'Licuar limón, ají amarillo, ajo, kion y sal.',
      'Colar la crema y agregar aceite de oliva.',
      'Acomodar las láminas de pescado en un plato.',
      'Bañar con la crema de ají amarillo justo antes de servir.',
      'Decorar con cilantro y cebolla china.',
      'Servir inmediatamente.'
    ],
    false,
    true,
    false,
    true
  ),

  // Comidas Saludables
  new Meal(
    'm11',
    ['c5'],
    'Quinoa con Vegetales Andinos',
    'affordable',
    'simple',
    'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg',
    30,
    [
      '2 tazas de Quinua',
      '1 Zapallo',
      '200g de Espinaca',
      '1 Choclo desgranado',
      '1 Cebolla roja',
      '2 dientes de Ajo',
      'Aceite de oliva',
      'Sal',
      'Pimienta',
      'Comino'
    ],
    [
      'Lavar bien la quinua hasta que el agua salga clara.',
      'Cocinar la quinua en agua con sal por 15 minutos.',
      'Cortar el zapallo en cubos y cocinar al vapor.',
      'Saltear la cebolla y ajo en aceite de oliva.',
      'Agregar el choclo y cocinar por 5 minutos.',
      'Añadir la espinaca hasta que se marchite.',
      'Mezclar la quinua cocida con los vegetales.',
      'Sazonar con sal, pimienta y comino. Servir caliente.'
    ],
    true,
    false,
    true,
    true
  ),

  new Meal(
    'm12',
    ['c5'],
    'Ensalada de Palta con Quinua',
    'affordable',
    'simple',
    'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg',
    20,
    [
      '1 taza de Quinua cocida',
      '2 Paltas maduras',
      '2 Tomates',
      '1 Cebolla morada',
      '1 Pepino',
      'Jugo de 3 limones',
      'Aceite de oliva',
      'Cilantro fresco',
      'Sal',
      'Pimienta'
    ],
    [
      'Cocinar la quinua y dejar enfriar.',
      'Cortar la palta, tomate, cebolla y pepino en cubos.',
      'Mezclar todos los vegetales con la quinua fría.',
      'Preparar vinagreta con limón, aceite de oliva, sal y pimienta.',
      'Agregar cilantro fresco picado.',
      'Mezclar bien todos los ingredientes.',
      'Refrigerar por 15 minutos antes de servir.',
      'Servir frío.'
    ],
    true,
    true,
    true,
    true
  ),

  new Meal(
    'm13',
    ['c5', 'c4'],
    'Sudado de Pescado',
    'affordable',
    'simple',
    'https://images.pexels.com/photos/2374946/pexels-photo-2374946.jpeg',
    35,
    [
      '4 filetes de Pescado blanco',
      '2 Tomates',
      '1 Cebolla roja',
      '2 Ajíes amarillos',
      '1 taza de Vino blanco',
      'Cilantro',
      'Limón',
      'Sal',
      'Pimienta',
      'Yuca cocida'
    ],
    [
      'Cortar la cebolla en gajos y los tomates en rodajas.',
      'En una olla, colocar una cama de cebolla y tomate.',
      'Sazonar los filetes de pescado con sal, pimienta y limón.',
      'Colocar el pescado sobre las verduras.',
      'Agregar ají amarillo en tiras y cilantro.',
      'Añadir el vino blanco.',
      'Tapar y cocinar a fuego medio por 15-20 minutos.',
      'Servir con yuca cocida y el jugo del sudado.'
    ],
    false,
    true,
    false,
    true
  ),

  // Comidas Exóticas
  new Meal(
    'm14',
    ['c6', 'c10'],
    'Juane Amazónico',
    'affordable',
    'challenging',
    'https://perujungletrips.com/wp-content/uploads/2022/07/juane2.jpg.webp',
    90,
    [
      '1 Gallina o pollo',
      '3 tazas de Arroz',
      '4 Huevos',
      '10 Aceitunas',
      '2 Ajíes amarillos',
      '1 Cebolla',
      '3 dientes de Ajo',
      'Comino',
      'Palillo',
      'Hojas de bijao',
      'Pabilo'
    ],
    [
      'Cocinar la gallina y desmenuzar, reservar el caldo.',
      'Preparar aderezo con cebolla, ajo, ají amarillo, comino y palillo.',
      'Cocinar el arroz en el caldo de gallina.',
      'Mezclar el arroz con el aderezo.',
      'Batir los huevos y mezclar con el arroz.',
      'En hojas de bijao, colocar arroz, presa de gallina y aceitunas.',
      'Envolver formando un paquete y amarrar con pabilo.',
      'Hervir los juanes por 1.5 horas. Servir caliente.'
    ],
    false,
    false,
    false,
    false
  ),

  new Meal(
    'm15',
    ['c6', 'c3'],
    'Inchicapi',
    'affordable',
    'challenging',
    'https://www.recetasnestle.com.pe/sites/default/files/styles/recipe_detail_desktop_new/public/srh_recipes/1a2d0d95ce149a2498fa185799376a1f.webp',
    60,
    [
      '1 Gallina',
      '1 taza de Maní tostado',
      '200g de Yuca',
      '1 Cebolla',
      '4 dientes de Ajo',
      'Sacha culantro',
      'Comino',
      'Sal',
      'Pimienta',
      'Cilantro'
    ],
    [
      'Cocinar la gallina en agua con sal hasta que esté tierna.',
      'Retirar la gallina y cortar en presas.',
      'Tostar el maní y moler hasta formar una pasta.',
      'Agregar la pasta de maní al caldo y mezclar bien.',
      'Añadir yuca pelada y cortada en trozos.',
      'Preparar aderezo con cebolla, ajo y comino, agregar al caldo.',
      'Cocinar hasta que la yuca esté suave y el caldo espeso.',
      'Agregar sacha culantro y cilantro. Servir las presas con el caldo.'
    ],
    false,
    false,
    false,
    false
  ),

  new Meal(
    'm16',
    ['c6', 'c10'],
    'Cuy Chactado',
    'luxurious',
    'challenging',
    'https://static.wixstatic.com/media/8483ce_125f4bb3525d4a54903175bab23556b9~mv2.jpg/v1/fill/w_720,h_480,al_c,lg_1,q_80,enc_avif,quality_auto/8483ce_125f4bb3525d4a54903175bab23556b9~mv2.jpg',
    45,
    [
      '2 Cuyes limpios',
      '4 dientes de Ajo',
      '2 Ajíes amarillos',
      'Comino',
      'Sal',
      'Pimienta',
      'Aceite vegetal',
      'Papas doradas',
      'Ensalada',
      'Salsa de ají'
    ],
    [
      'Limpiar bien los cuyes y abrirlos en mariposa.',
      'Preparar macerado con ajo, ají, comino, sal y pimienta.',
      'Marinar los cuyes por 2 horas.',
      'Calentar abundante aceite en una sartén grande.',
      'Freír los cuyes presionándolos con una piedra plana.',
      'Cocinar hasta que estén dorados y crujientes.',
      'Escurrir el exceso de aceite.',
      'Servir con papas doradas, ensalada y salsa de ají.'
    ],
    false,
    false,
    false,
    false
  ),

  new Meal(
    'm17',
    ['c6', 'c7'],
    'Tacacho con Cecina',
    'affordable',
    'simple',
    'https://blog.viajesmachupicchu.travel/wp-content/uploads/2025/09/tacacho-con-cecina-1.jpg',
    40,
    [
      '6 Plátanos verdes',
      '400g de Cecina (carne de cerdo seca)',
      '200g de Chorizo',
      'Manteca de cerdo',
      '4 dientes de Ajo',
      'Sal',
      'Pimienta',
      'Cebolla',
      'Tomate'
    ],
    [
      'Asar los plátanos verdes hasta que estén tiernos.',
      'Pelar y majar los plátanos calientes.',
      'Mezclar con manteca de cerdo, ajo molido, sal y pimienta.',
      'Formar bolas con la masa de plátano (tacacho).',
      'Asar la cecina y el chorizo en la parrilla.',
      'Cortar en trozos cuando estén dorados.',
      'Preparar ensalada criolla con cebolla y tomate.',
      'Servir el tacacho acompañado de cecina, chorizo y ensalada.'
    ],
    false,
    false,
    false,
    false
  ),

  // Postres
  new Meal(
    'm18',
    ['c9', 'c10'],
    'Mazamorra Morada',
    'affordable',
    'simple',
    'https://rapirecetas.com/assets/images/2025/09/mazamorra-morada_800x534.webp',
    50,
    [
      '500g de Maíz morado',
      '1 Piña',
      '2 Manzanas',
      '1 Membrillo',
      '2 tazas de Azúcar',
      'Canela en rama',
      'Clavo de olor',
      'Fécula de maíz',
      'Limón',
      'Frutas secas (guindones, pasas)'
    ],
    [
      'Hervir el maíz morado con canela y clavo por 45 minutos.',
      'Colar el líquido morado.',
      'Agregar las frutas picadas y cocinar.',
      'Añadir azúcar y jugo de limón.',
      'Disolver fécula de maíz en agua fría.',
      'Agregar la fécula al preparado removiendo constantemente.',
      'Cocinar hasta que espese.',
      'Servir frío decorado con canela en polvo.'
    ],
    true,
    true,
    true,
    false
  ),

  new Meal(
    'm19',
    ['c9', 'c10'],
    'Picarones',
    'affordable',
    'challenging',
    'https://www.peru.travel/Contenido/General/Imagen/es/301/1.1/picarones.jpg',
    90,
    [
      '500g de Zapallo',
      '500g de Camote',
      '2 tazas de Harina',
      '1 cucharada de Levadura',
      'Anís en grano',
      'Aceite para freír',
      '2 tazas de Chancaca',
      'Canela',
      'Clavo de olor',
      'Cáscara de naranja'
    ],
    [
      'Cocinar el zapallo y camote, hacer puré.',
      'Disolver la levadura en agua tibia con anís.',
      'Mezclar el puré con harina y levadura.',
      'Dejar reposar la masa por 1 hora.',
      'Preparar miel: hervir chancaca con canela, clavo y naranja.',
      'Calentar aceite abundante.',
      'Formar aros con la masa y freír hasta dorar.',
      'Escurrir y bañar con la miel de chancaca caliente.'
    ],
    true,
    false,
    true,
    false
  ),

  new Meal(
    'm20',
    ['c9', 'c10'],
    'Arroz con Leche Peruano',
    'affordable',
    'simple',
    'https://comopreparar.pe/app/public_root/imgs/medios/68b5db06292b2_68960aaadc9fc_arroz_1.jpeg',
    45,
    [
      '1 taza de Arroz',
      '4 tazas de Leche',
      '1 lata de Leche condensada',
      '1 Canela en rama',
      'Cáscara de naranja',
      'Clavo de olor',
      '1/2 taza de Pasas',
      'Esencia de vainilla',
      'Canela en polvo'
    ],
    [
      'Hervir el arroz con canela en rama, clavo y cáscara de naranja.',
      'Cuando esté suave, agregar la leche.',
      'Cocinar a fuego bajo removiendo constantemente.',
      'Añadir la leche condensada.',
      'Agregar las pasas y vainilla.',
      'Cocinar hasta obtener consistencia cremosa.',
      'Retirar la canela en rama, clavo y cáscara.',
      'Servir frío espolvoreado con canela en polvo.'
    ],
    true,
    false,
    true,
    false
  ),

  new Meal(
    'm21',
    ['c9', 'c10'],
    'Alfajores Peruanos',
    'affordable',
    'challenging',
    'https://morenacocina.com/wp-content/uploads/2022/04/Alfajores-8.-IMG_2197-1000.jpg',
    120,
    [
      '2 tazas de Harina',
      '1 taza de Maicena',
      '200g de Mantequilla',
      '3 Yemas',
      '1/2 taza de Azúcar',
      'Ralladura de limón',
      'Pisco',
      'Manjar blanco',
      'Azúcar impalpable',
      'Canela en polvo'
    ],
    [
      'Mezclar harina, maicena, azúcar y ralladura de limón.',
      'Agregar mantequilla fría en cubos.',
      'Añadir yemas y un poco de pisco.',
      'Formar una masa y refrigerar por 30 minutos.',
      'Estirar la masa y cortar círculos.',
      'Hornear a 180°C por 12-15 minutos.',
      'Dejar enfriar y rellenar con manjar blanco.',
      'Espolvorear con azúcar impalpable y canela.'
    ],
    true,
    false,
    true,
    false
  ),

  new Meal(
    'm22',
    ['c9', 'c10'],
    'Ranfañote',
    'affordable',
    'simple',
    'https://campograndeperu.com/wp-content/uploads/2024/02/ranfanote-4.jpg.webp',
    40,
    [
      '8 panes de yema',
      '2 tazas de Chancaca',
      '1 taza de Agua',
      'Canela en rama',
      'Clavo de olor',
      '1/2 taza de Pasas',
      '1/2 taza de Nueces',
      'Mantequilla',
      'Queso fresco'
    ],
    [
      'Cortar el pan en rebanadas gruesas.',
      'Tostar ligeramente con mantequilla.',
      'Preparar miel: hervir chancaca con agua, canela y clavo.',
      'Colar la miel.',
      'Acomodar el pan en un refractario.',
      'Agregar pasas y nueces.',
      'Bañar con la miel de chancaca caliente.',
      'Servir tibio acompañado de queso fresco.'
    ],
    true,
    false,
    true,
    false
  )
];