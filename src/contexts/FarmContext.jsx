import React, { createContext, useContext, useState, useEffect } from 'react';

const FarmContext = createContext();

const INITIAL_FIELDS = [
  {
    id: 'f1',
    nameNe: 'माथिल्लो गरा (खेत)',
    nameEn: 'Upper Terrace',
    area: 4,
    unit: 'ropani',
    soilTypeNe: 'दोमट माटो (Loam)',
    soilTypeEn: 'Loam Soil',
    irrigationNe: 'कुलो / नहर',
    irrigationEn: 'Canal Irrigation',
  },
  {
    id: 'f2',
    nameNe: 'तल्लो गरा (बारी)',
    nameEn: 'Lower Terrace',
    area: 2.5,
    unit: 'ropani',
    soilTypeNe: 'बलौटे दोमट (Sandy Loam)',
    soilTypeEn: 'Sandy Loam',
    irrigationNe: 'आकासे पानी / पाइप',
    irrigationEn: 'Rainfed / Pipe',
  }
];

const INITIAL_CROPS = [
  {
    id: 'c1',
    fieldId: 'f1',
    cropId: 'rice',
    cropNameNe: 'धान (खुमल-४)',
    cropNameEn: 'Rice (Khumal-4)',
    plantingDate: '२०८१-०३-१५',
    expectedHarvest: '२०८१-०७-२०',
    statusNe: 'फूल लाग्दै',
    statusEn: 'Flowering Stage',
  },
  {
    id: 'c2',
    fieldId: 'f2',
    cropId: 'tomato',
    cropNameNe: 'गोलभेडा (सिर्जना)',
    cropNameEn: 'Tomato (Srijana)',
    plantingDate: '२०८१-०४-१०',
    expectedHarvest: '२०८१-०६-२५',
    statusNe: 'फल लाग्दै',
    statusEn: 'Fruiting Stage',
  }
];

const INITIAL_EXPENSES = [
  {
    id: 'e1',
    date: '२०८१-०३-०१',
    categoryNe: 'बीउ',
    categoryEn: 'Seeds',
    amount: 1800,
    descriptionNe: 'खुमल-४ धानको बीउ',
    descriptionEn: 'Khumal-4 rice seeds'
  },
  {
    id: 'e2',
    date: '२०८१-०३-१०',
    categoryNe: 'मल तथा पोषण',
    categoryEn: 'Fertilizer',
    amount: 3500,
    descriptionNe: 'डी.ए.पी. र युरिया मल',
    descriptionEn: 'DAP and Urea fertilizer'
  },
  {
    id: 'e3',
    date: '२०८१-०३-१५',
    categoryNe: 'श्रम / ज्याला',
    categoryEn: 'Labor',
    amount: 7200,
    descriptionNe: 'रोपाइँ ज्याला (६ जना)',
    descriptionEn: 'Transplanting labor (6 people)'
  }
];

const INITIAL_PRODUCTION = [
  {
    id: 'p1',
    date: '२०८०-११-२५',
    cropNe: 'गोलभेडा',
    cropEn: 'Tomato',
    quantity: 450,
    unit: 'kg',
    sellingPrice: 42,
    totalIncome: 18900,
    marketNe: 'कालीमाटी बजार',
    marketEn: 'Kalimati Market'
  }
];

export function FarmProvider({ children }) {
  const [fields, setFields] = useState(() => {
    const saved = localStorage.getItem('agronep_farm_fields');
    return saved ? JSON.parse(saved) : INITIAL_FIELDS;
  });

  const [crops, setCrops] = useState(() => {
    const saved = localStorage.getItem('agronep_farm_crops');
    return saved ? JSON.parse(saved) : INITIAL_CROPS;
  });

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('agronep_farm_expenses');
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });

  const [production, setProduction] = useState(() => {
    const saved = localStorage.getItem('agronep_farm_production');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTION;
  });

  useEffect(() => {
    localStorage.setItem('agronep_farm_fields', JSON.stringify(fields));
  }, [fields]);

  useEffect(() => {
    localStorage.setItem('agronep_farm_crops', JSON.stringify(crops));
  }, [crops]);

  useEffect(() => {
    localStorage.setItem('agronep_farm_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('agronep_farm_production', JSON.stringify(production));
  }, [production]);

  const addField = (field) => {
    setFields(prev => [...prev, { ...field, id: 'f_' + Date.now() }]);
  };

  const deleteField = (id) => {
    setFields(prev => prev.filter(f => f.id !== id));
  };

  const addCrop = (crop) => {
    setCrops(prev => [...prev, { ...crop, id: 'c_' + Date.now() }]);
  };

  const deleteCrop = (id) => {
    setCrops(prev => prev.filter(c => c.id !== id));
  };

  const addExpense = (expense) => {
    setExpenses(prev => [...prev, { ...expense, id: 'e_' + Date.now() }]);
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const addProduction = (prod) => {
    setProduction(prev => [...prev, { ...prod, id: 'p_' + Date.now() }]);
  };

  const deleteProduction = (id) => {
    setProduction(prev => prev.filter(p => p.id !== id));
  };

  // Calculations
  const totalExpenses = expenses.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
  const totalIncome = production.reduce((acc, curr) => acc + (Number(curr.totalIncome) || 0), 0);
  const netProfit = totalIncome - totalExpenses;

  return (
    <FarmContext.Provider value={{
      fields,
      crops,
      expenses,
      production,
      addField,
      deleteField,
      addCrop,
      deleteCrop,
      addExpense,
      deleteExpense,
      addProduction,
      deleteProduction,
      totalExpenses,
      totalIncome,
      netProfit
    }}>
      {children}
    </FarmContext.Provider>
  );
}

export function useFarm() {
  const context = useContext(FarmContext);
  if (!context) {
    throw new Error('useFarm must be used within a FarmProvider');
  }
  return context;
}
