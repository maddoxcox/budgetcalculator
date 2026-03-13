import React, { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  useColorScheme,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <BudgetCalculator />
    </SafeAreaProvider>
  );
}

function BudgetCalculator() {
  const [income, setIncome] = useState('');
  const [result, setResult] = useState<{
    needs: number;
    wants: number;
    savings: number;
  } | null>(null);

  const calculate = () => {
    const amount = parseFloat(income);
    if (isNaN(amount) || amount <= 0) {
      return;
    }

    setResult({
      needs: amount * 0.5,
      wants: amount * 0.3,
      savings: amount * 0.2,
    });
  };

  const reset = () => {
    setIncome('');
    setResult(null);
  };

  const formatMoney = (value: number) => {
    return '$' + value.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>50 / 30 / 20</Text>
        <Text style={styles.subtitle}>Budget Calculator</Text>

        <View style={styles.inputSection}>
          <Text style={styles.label}>Monthly Income (after tax)</Text>
          <View style={styles.inputRow}>
            <Text style={styles.dollarSign}>$</Text>
            <TextInput
              style={styles.input}
              placeholder="0.00"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={income}
              onChangeText={setIncome}
            />
          </View>

          <TouchableOpacity style={styles.calculateBtn} onPress={calculate}>
            <Text style={styles.calculateBtnText}>Calculate</Text>
          </TouchableOpacity>
        </View>

        {result && (
          <View style={styles.resultsSection}>
            <View style={[styles.resultCard, styles.needsCard]}>
              <Text style={styles.resultPercent}>50%</Text>
              <Text style={styles.resultLabel}>Needs</Text>
              <Text style={styles.resultAmount}>{formatMoney(result.needs)}</Text>
              <Text style={styles.resultHint}>Rent, groceries, utilities, insurance</Text>
            </View>

            <View style={[styles.resultCard, styles.wantsCard]}>
              <Text style={styles.resultPercent}>30%</Text>
              <Text style={styles.resultLabel}>Wants</Text>
              <Text style={styles.resultAmount}>{formatMoney(result.wants)}</Text>
              <Text style={styles.resultHint}>Dining out, entertainment, hobbies</Text>
            </View>

            <View style={[styles.resultCard, styles.savingsCard]}>
              <Text style={styles.resultPercent}>20%</Text>
              <Text style={styles.resultLabel}>Savings</Text>
              <Text style={styles.resultAmount}>{formatMoney(result.savings)}</Text>
              <Text style={styles.resultHint}>Emergency fund, investments, debt</Text>
            </View>

            <TouchableOpacity style={styles.resetBtn} onPress={reset}>
              <Text style={styles.resetBtnText}>Reset</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#1a1a2e',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
  },
  inputSection: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  dollarSign: {
    fontSize: 24,
    color: '#666',
    marginRight: 4,
  },
  input: {
    flex: 1,
    fontSize: 24,
    color: '#1a1a2e',
    paddingVertical: 14,
  },
  calculateBtn: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  calculateBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  resultsSection: {
    marginTop: 24,
    gap: 16,
  },
  resultCard: {
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  needsCard: {
    backgroundColor: '#e8f4fd',
  },
  wantsCard: {
    backgroundColor: '#fff3e0',
  },
  savingsCard: {
    backgroundColor: '#e8f5e9',
  },
  resultPercent: {
    fontSize: 14,
    fontWeight: '700',
    color: '#666',
    marginBottom: 4,
  },
  resultLabel: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 4,
  },
  resultAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1a1a2e',
    marginBottom: 8,
  },
  resultHint: {
    fontSize: 13,
    color: '#888',
  },
  resetBtn: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  resetBtnText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default App;
