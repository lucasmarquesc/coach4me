import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // --- PARTES ORIGINAIS MANTIDAS ---
  container: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e6e6f0',
    borderRadius: 8,
    marginBottom: 16,
    overflow: 'hidden',
  },

  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#eee',
  },

  profileInfo: {
    marginLeft: 16,
  },

  name: {
    fontFamily: 'Archivo_700Bold',
    color: '#32364d',
    fontSize: 20,
  },

  subject: {
    fontFamily: 'Poppins_400Regular',
    color: '#6a6180',
    fontSize: 12,
    marginTop: 4,
  },

  bio: {
    marginHorizontal: 24,
    fontFamily: 'Poppins_400Regular',
    fontSize: 14,
    lineHeight: 24,
    color: '#6a6180',
  },

  footer: {
    backgroundColor: '#fafafc',
    padding: 24,
    alignItems: 'center',
    marginTop: 24,
  },

  price: {
    fontFamily: 'Poppins_400Regular',
    color: '#6a6180',
    fontSize: 14,
  },

  priceValue: {
    fontFamily: 'Archivo_700Bold',
    color: '#8257e5',
    fontSize: 16,
  },

  // --- PARTES MODIFICADAS ---
  buttonsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap', // Permite que os botões quebrem a linha
    marginTop: 16,
  },

  favoriteButton: {
    backgroundColor: '#8257e5',
    width: 56,
    height: 56,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8, // Espaço à direita
    marginBottom: 8, // Espaço abaixo (para quando quebrar a linha)
  },

  favorited: {
    backgroundColor: '#e33d3d',
  },

  // Estilo base para os botões de contato
  contactButton: {
    height: 56,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 8,
    marginRight: 8,
    
    flexGrow: 1,      // Permite que o botão cresça
    flexBasis: '40%', // Define um "tamanho" base, ajudando no wrap
    minWidth: 140,    // Largura mínima para não ficar muito pequeno
  },

  contactButtonText: {
    color: '#fff',
    fontFamily: 'Archivo_700Bold',
    fontSize: 14, // Fonte levemente menor para caber melhor
    marginLeft: 12,
  },
  
  // --- ESTILOS NOVOS ---
  whatsappButton: {
    backgroundColor: '#04d361',
  },

  instagramButton: {
    backgroundColor: '#E1306C', // Cor do Instagram
  },

  linkedinButton: {
    backgroundColor: '#0077B5', // Cor do LinkedIn
  },

  icon: {
    width: 20, // Ícones levemente menores
    height: 20, 
    resizeMode: 'contain',
  },

});

export default styles;