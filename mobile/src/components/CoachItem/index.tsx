import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react';
import { View, Image, Text, Linking } from 'react-native';
import { RectButton } from 'react-native-gesture-handler';

import heartOutlineIcon from '../../assets/images/icons/heart-outline.png'
import unfavoriteIcon from '../../assets/images/icons/unfavorite.png'
import whatsappIcon from '../../assets/images/icons/whatsapp.png'
import instagramIcon from '../../assets/images/icons/instasocial.png'
import linkedinIcon from '../../assets/images/icons/linkedin.png'
import api from '../../services/api';

import styles from './styles';

export interface Coach {
  id: number;
  avatar: string;
  bio: string;
  cost: number;
  name: string;
  subject: string;
  whatsapp: string;
  instagram?: string;
  linkedin?: string;
}

interface CoachItemProps {
  coach: Coach;
  favorited: boolean;
}

const CoachItem: React.FC<CoachItemProps> = ({ coach, favorited }) => {
  const [isFavorited, setIsFavorited] = useState(favorited);
  
  function handleLinkToWhatsapp() {
    api.post('connections', {
      coach_id: coach.id,
    });

    Linking.openURL(`whatsapp://send?phone=${coach.whatsapp}`);
  }

  function handleLinkToInstagram() {
    api.post('connections', {
      coach_id: coach.id,
    });

    Linking.openURL(`${coach.instagram}`);
  }

  function handleLinkToLinkedin() {
    api.post('connections', {
      coach_id: coach.id,
    });

    Linking.openURL(`${coach.linkedin}`);
  }

  async function handleToggleFavorite() {
    const favorites = await AsyncStorage.getItem('favorites');

    let favoritesArray = [];

    if (favorites) {
      favoritesArray = JSON.parse(favorites);
    }

    if (isFavorited) {
      const favoriteIndex = favoritesArray.findIndex((coachItem: Coach) => {
        return coachItem.id === coach.id;
      });

      favoritesArray.splice(favoriteIndex, 1);

      setIsFavorited(false);
    } else {
      favoritesArray.push(coach);

      setIsFavorited(true);
    }

    await AsyncStorage.setItem('favorites', JSON.stringify(favoritesArray));
  }

  return (
    <View style={styles.container}>
    
      <View style={styles.profile}>
        <Image 
          style={styles.avatar}
          source={{ uri: coach.avatar }}
        />

        <View style={styles.profileInfo}>
          <Text style={styles.name}>{coach.name}</Text>
          <Text style={styles.subject}>{coach.subject}</Text>
        </View>
      </View>

      <Text style={styles.bio}>
        {coach.bio}
      </Text>
      
      <View style={styles.footer}>
        <Text style={styles.price}>
          Preço/hora {'   '}
          <Text style={styles.priceValue}>R$ {coach.cost}</Text>
        </Text>

        {/* --- ESTRUTURA MODIFICADA --- */}
        <View style={styles.buttonsContainer}>
          <RectButton 
            onPress={handleToggleFavorite}
            style={[
              styles.favoriteButton, 
              isFavorited ? styles.favorited : {}
            ]}
          >
            <Image source={isFavorited ? unfavoriteIcon : heartOutlineIcon} style={styles.icon}/>
          </RectButton>

          {/* Botões sociais agora são irmãos do "Favorite" */}
          {coach.whatsapp && (
            <RectButton 
              onPress={handleLinkToWhatsapp} 
              style={[styles.contactButton, styles.whatsappButton]} 
            >
              <Image source={whatsappIcon} style={styles.icon}/>
              <Text style={styles.contactButtonText}>WhatsApp</Text>
            </RectButton>
          )}

          {coach.instagram && (
            <RectButton 
              onPress={handleLinkToInstagram} 
              style={[styles.contactButton, styles.instagramButton]}
            >
              <Image source={instagramIcon} style={styles.icon}/>
              <Text style={styles.contactButtonText}>Instagram</Text>
            </RectButton>
          )}

          {coach.linkedin && (
            <RectButton 
              onPress={handleLinkToLinkedin} 
              style={[styles.contactButton, styles.linkedinButton]}
            >
              <Image source={linkedinIcon} style={styles.icon}/>
              <Text style={styles.contactButtonText}>LinkedIn</Text>
            </RectButton>
          )}
        </View>
        {/* --- FIM DA ESTRUTURA MODIFICADA --- */}

      </View>
    </View>
  );
}

export default CoachItem;