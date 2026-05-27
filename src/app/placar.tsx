import React, {useEffect } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { countries } from '../data/countries';
// @ts-ignore
import { useState } from 'react';
import { SafeAreaProvider} from 'react-native-safe-area-context';
import _ from '../../underscore-esm-min';

import { GameHeader } from '../components/GameHeader';
import { FlagQuestion } from '../components/FlagQuestion';
import { OptionButton } from '../components/OptionButton';
import { FeedbackScreen } from '../components/FeedbackScreen';

import { FlatList, ActivityIndicator } from 'react-native';
import {api} from '../api/axios';

type TelaStatus = 'initial' | 'normal-scores' | 'timed-scores';
const [currentAPI, SetAPIType] = useState<TelaStatus>('initial');


const PlacarScreen = ()=>{



const ApiPlacar = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    buscarDadosAPI().then(resultado => setData(resultado));
  }); 

}

const buscarDadosAPI = async () => {
  try {
    const response = await api.get(currentAPI);
    console.log(response.data.results);
  } catch (error) {
    console.error('Falha na requisição:', error);
  }
};






}