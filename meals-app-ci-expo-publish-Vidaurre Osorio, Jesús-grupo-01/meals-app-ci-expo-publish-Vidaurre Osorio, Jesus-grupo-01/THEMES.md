# Sistema de Themes - Meals App

## Descripción

La aplicación Meals App ahora cuenta con un sistema completo de themes que permite a los usuarios personalizar la apariencia de la aplicación. El sistema soporta múltiples temas predefinidos y es fácilmente extensible para agregar nuevos themes.

## Themes Disponibles

### 1. Light (Claro)
- **Descripción**: Tema claro predeterminado con tonos verdes
- **Color principal**: Verde (#008000)
- **Ideal para**: Uso diurno, mayor legibilidad

### 2. Dark (Oscuro)
- **Descripción**: Tema oscuro para reducir fatiga visual
- **Color principal**: Verde claro (#52b788)
- **Ideal para**: Uso nocturno, ambientes con poca luz

### 3. Ocean (Océano)
- **Descripción**: Tema alternativo con tonos azules del océano
- **Color principal**: Azul océano (#006994)
- **Ideal para**: Quienes prefieren tonos fríos y calmantes

### 4. Sunset (Atardecer)
- **Descripción**: Tema alternativo con tonos cálidos naranja/rojizo
- **Color principal**: Rojo (#dc2626)
- **Ideal para**: Quienes prefieren tonos cálidos y energéticos

## Arquitectura del Sistema

### Archivos Principales

1. **constants/Colors.js**
   - Define todos los themes disponibles
   - Exporta `Themes` object con todos los temas
   - Mantiene compatibilidad exportando theme por defecto

2. **context/ThemeContext.js**
   - Context de React para gestionar el theme activo
   - Hook personalizado `useTheme()` para acceder al theme
   - Persistencia del theme usando AsyncStorage

3. **components/ThemeSelector.js**
   - Componente UI para seleccionar el theme
   - Muestra preview de colores de cada theme
   - Indica el theme actualmente activo

## Uso del Sistema

### Para usuarios finales

1. Abrir el menú drawer (hamburguesa)
2. Seleccionar "Cambiar Tema"
3. Elegir el theme deseado
4. El theme se aplica inmediatamente en toda la app
5. La preferencia se guarda automáticamente

### Para desarrolladores

#### Usar el theme en un componente nuevo

```javascript
import { useTheme } from '../context/ThemeContext';

function MyComponent() {
  const { theme } = useTheme();

  return (
    <View style={{ backgroundColor: theme.backgroundLight }}>
      <Text style={{ color: theme.textDark }}>Hola Mundo</Text>
    </View>
  );
}
```

#### Agregar un nuevo theme

1. Abrir `constants/Colors.js`
2. Crear un nuevo objeto con todos los colores requeridos
3. Agregarlo al objeto `Themes`:

```javascript
const MyNewTheme = {
  primary: '#yourcolor',
  primaryLight: '#yourcolor',
  // ... todos los demás colores
  categories: categoryColors,
};

export const Themes = {
  light: LightTheme,
  dark: DarkTheme,
  ocean: OceanTheme,
  sunset: SunsetTheme,
  mynew: MyNewTheme, // Agregar aquí
};
```

4. Actualizar `components/ThemeSelector.js` para incluir la información del nuevo theme:

```javascript
const themeInfo = {
  // ... themes existentes
  mynew: {
    name: 'Mi Nuevo Tema',
    icon: 'flame',
    description: 'Descripción del tema',
    color: '#yourcolor',
  },
};
```

## Propiedades de Color Disponibles

Cada theme debe incluir las siguientes propiedades:

### Colores Principales
- `primary`: Color principal de la marca
- `primaryLight`: Versión más clara
- `primaryMedium`: Versión intermedia
- `primaryDark`: Versión más oscura

### Fondos
- `backgroundLight`: Fondo principal claro
- `backgroundGray`: Fondo gris secundario
- `backgroundWhite`: Fondo blanco/principal
- `backgroundGreenLight`: Fondo verde claro
- `backgroundGreenPale`: Fondo verde muy claro

### Textos
- `textDark`: Texto oscuro principal
- `textGray`: Texto gris secundario
- `textDarkGray`: Texto gris oscuro
- `textVeryDark`: Texto muy oscuro
- `textBlack`: Texto negro
- `textWhite`: Texto blanco

### Acentos
- `accentGreen`: Verde de acento
- `accentGreenUnderline`: Verde para subrayados

### Badges
- `badgeBlue`: Azul para badges
- `badgeBlueLight`: Azul claro para badges

### Complejidad
- `complexitySimple`: Color para "fácil"
- `complexityChallenging`: Color para "medio"
- `complexityHard`: Color para "difícil"

### Affordability
- `affordabilityPricey`: Color para "moderado"
- `affordabilityLuxurious`: Color para "premium"

### Genéricos
- `white`: Blanco
- `black`: Negro
- `gray`: Gris
- `grayMedium`: Gris medio

### Sombras
- `shadowBlack`: Negro para sombras
- `shadowBlackOpacity`: Negro con opacidad

### Transparencias
- `whiteTransparent`: Blanco transparente

### Categorías
- `categories`: Objeto con colores de categorías (compartido entre todos los themes)

## Persistencia

El theme seleccionado se guarda automáticamente en AsyncStorage con la key `'app-theme'`. Cuando la aplicación se reinicia, se carga automáticamente el último theme seleccionado.

## Migración de Código Existente

El código existente que usa `import Colors from '../constants/Colors'` sigue funcionando ya que se exporta el LightTheme por defecto. Sin embargo, se recomienda migrar a usar `useTheme()` para aprovechar los themes dinámicos.

## Beneficios del Sistema

1. **Personalización**: Los usuarios pueden elegir el theme que prefieran
2. **Accesibilidad**: Dark mode reduce fatiga visual
3. **Flexibilidad**: Fácil agregar nuevos themes
4. **Consistencia**: Todos los componentes usan la misma fuente de colores
5. **Persistencia**: La preferencia se mantiene entre sesiones

## Notas Técnicas

- El sistema usa React Context API para el estado global
- AsyncStorage de React Native para persistencia
- Los colores de categorías se mantienen consistentes entre themes
- El cambio de theme es inmediato en toda la aplicación
- Compatible con todos los componentes existentes
