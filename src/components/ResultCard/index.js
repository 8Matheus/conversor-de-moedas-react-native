// Não esqueça de importar o View e Text do react-native no topo do arquivo
import { View, Text } from 'react-native';
import { styles } from './styles';


export function ResultCard({
    exchangeRate,
    result,
    fromCurrency,
    toCurrency,
    currencies,
}) {

    if (!result || !exchangeRate) return null

    const toSymbol = currencies.find(currency => currency.code === toCurrency).toSymbol


    return (
        <View style={styles.container}>
            <Text style={styles.label}>Resultado:</Text>
            <Text style={styles.amount}> {toSymbol} {result} </Text>
            <Text style={styles.rate}> Taxa de Câmbio 1: {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}  </Text>

        </View>
    );

} 