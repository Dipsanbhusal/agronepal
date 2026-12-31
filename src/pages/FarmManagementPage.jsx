import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useFarm } from '../contexts/FarmContext';
import { formatCurrency, formatWeight } from '../utils/formatters';
import { Card, Badge, Button } from '../components/common/UIElements';
import { Modal } from '../components/common/FeedbackModals';
import {
  Tractor,
  Plus,
  Trash2,
  DollarSign,
  TrendingUp,
  Sprout,
  Layers,
  Calendar,
  CreditCard
} from 'lucide-react';

export function FarmManagementPage() {
  const { isNepali } = useLanguage();
  const {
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
  } = useFarm();

  const [activeTab, setActiveTab] = useState('fields'); // 'fields', 'crops', 'expenses', 'production'
  
  // Modals
  const [isFieldModalOpen, setIsFieldModalOpen] = useState(false);
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isProdModalOpen, setIsProdModalOpen] = useState(false);

  // Field form
  const [fieldName, setFieldName] = useState('');
  const [fieldArea, setFieldArea] = useState('2');
  const [fieldUnit, setFieldUnit] = useState('ropani');
  const [fieldSoil, setFieldSoil] = useState('दोमट माटो');
  const [fieldIrrigation, setFieldIrrigation] = useState('कुलो / नहर');

  // Crop form
  const [cropFieldId, setCropFieldId] = useState('');
  const [cropName, setCropName] = useState('');
  const [cropPlantDate, setCropPlantDate] = useState('२०८१-०४-०१');
  const [cropHarvestDate, setCropHarvestDate] = useState('२०८१-०७-१५');
  const [cropStatus, setCropStatus] = useState('वृद्धि अवस्था');

  // Expense form
  const [expCat, setExpCat] = useState('बीउ');
  const [expAmount, setExpAmount] = useState('1500');
  const [expDesc, setExpDesc] = useState('');
  const [expDate, setExpDate] = useState('२०८१-०५-०१');

  // Production form
  const [prodCrop, setProdCrop] = useState('');
  const [prodQty, setProdQty] = useState('200');
  const [prodPrice, setProdPrice] = useState('45');
  const [prodDate, setProdDate] = useState('२०८१-०५-२५');
  const [prodMarket, setProdMarket] = useState('स्थानीय बजार');

  const handleSaveField = (e) => {
    e.preventDefault();
    if (!fieldName) return;
    addField({
      nameNe: fieldName,
      nameEn: fieldName,
      area: parseFloat(fieldArea) || 1,
      unit: fieldUnit,
      soilTypeNe: fieldSoil,
      soilTypeEn: fieldSoil,
      irrigationNe: fieldIrrigation,
      irrigationEn: fieldIrrigation
    });
    setFieldName('');
    setIsFieldModalOpen(false);
  };

  const handleSaveCrop = (e) => {
    e.preventDefault();
    if (!cropName) return;
    addCrop({
      fieldId: cropFieldId || (fields[0]?.id || 'f1'),
      cropNameNe: cropName,
      cropNameEn: cropName,
      plantingDate: cropPlantDate,
      expectedHarvest: cropHarvestDate,
      statusNe: cropStatus,
      statusEn: cropStatus
    });
    setCropName('');
    setIsCropModalOpen(false);
  };

  const handleSaveExpense = (e) => {
    e.preventDefault();
    if (!expAmount) return;
    addExpense({
      date: expDate,
      categoryNe: expCat,
      categoryEn: expCat,
      amount: parseFloat(expAmount) || 0,
      descriptionNe: expDesc || expCat,
      descriptionEn: expDesc || expCat
    });
    setExpDesc('');
    setIsExpenseModalOpen(false);
  };

  const handleSaveProduction = (e) => {
    e.preventDefault();
    const qty = parseFloat(prodQty) || 0;
    const rate = parseFloat(prodPrice) || 0;
    addProduction({
      date: prodDate,
      cropNe: prodCrop || 'बाली',
      cropEn: prodCrop || 'Crop',
      quantity: qty,
      unit: 'kg',
      sellingPrice: rate,
      totalIncome: qty * rate,
      marketNe: prodMarket,
      marketEn: prodMarket
    });
    setProdCrop('');
    setIsProdModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Financial Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
            {isNepali ? 'मेरो खेतबारी तथा फार्म व्यवस्थापन' : 'Farm Management & Logbook'}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            {isNepali
              ? 'आफ्नो जग्गा, लगाइएका बाली, मल-बीउको लगानी खर्च र उत्पादन आम्दानीको डिजिटल अभिलेख।'
              : 'Digital ledger for recording farmer land holdings, planted crops, input costs, and sales revenue.'}
          </p>
        </div>
      </div>

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 sm:p-5 text-center bg-white dark:bg-zinc-900">
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
            {isNepali ? 'कुल उत्पादन आम्दानी' : 'Total Sales Income'}
          </span>
          <p className="text-2xl sm:text-3xl font-black text-emerald-700 dark:text-emerald-400 mt-1">
            {formatCurrency(totalIncome, isNepali)}
          </p>
        </Card>

        <Card className="p-4 sm:p-5 text-center bg-white dark:bg-zinc-900">
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
            {isNepali ? 'कुल लगानी खर्च' : 'Total Production Costs'}
          </span>
          <p className="text-2xl sm:text-3xl font-black text-zinc-700 dark:text-zinc-300 mt-1">
            {formatCurrency(totalExpenses, isNepali)}
          </p>
        </Card>

        <Card className={`p-4 sm:p-5 text-center border-2 ${
          netProfit >= 0
            ? 'bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-500/50'
            : 'bg-red-50/50 dark:bg-red-950/30 border-red-500/50'
        }`}>
          <span className="text-xs font-bold uppercase tracking-wider block">
            {netProfit >= 0 ? (isNepali ? 'खुद नाफा (Net Profit)' : 'Net Profit') : (isNepali ? 'नोक्सान (Net Loss)' : 'Net Loss')}
          </span>
          <p className={`text-2xl sm:text-3xl font-black mt-1 ${netProfit >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600'}`}>
            {formatCurrency(netProfit, isNepali)}
          </p>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 gap-4 overflow-x-auto no-scrollbar text-xs sm:text-sm font-bold">
        {[
          { id: 'fields', labelNe: 'मेरो खेत/जग्गा', labelEn: 'My Fields', count: fields.length },
          { id: 'crops', labelNe: 'लगाइएका बाली', labelEn: 'Planted Crops', count: crops.length },
          { id: 'expenses', labelNe: 'खर्च अभिलेख', labelEn: 'Expenses', count: expenses.length },
          { id: 'production', labelNe: 'उत्पादन तथा बिक्री', labelEn: 'Harvest & Sales', count: production.length },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
              activeTab === tab.id
                ? 'border-agrogreen-600 text-agrogreen-600 dark:text-agrogreen-400'
                : 'border-transparent text-zinc-400 hover:text-zinc-700'
            }`}
          >
            <span>{isNepali ? tab.labelNe : tab.labelEn}</span>
            <span className="px-1.5 py-0.2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-[10px]">
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Tab 1: Fields (मेरो खेत) */}
      {activeTab === 'fields' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
              {isNepali ? 'जग्गा तथा गराहरूको विवरण' : 'Registered Land Terraces'}
            </h3>
            <Button variant="primary" size="sm" onClick={() => setIsFieldModalOpen(true)}>
              <Plus className="w-3.5 h-3.5 mr-1" />
              {isNepali ? 'नयाँ खेत थप्नुहोस्' : 'Add Field'}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fields.map(f => (
              <Card key={f.id} className="p-4 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-base font-bold text-zinc-900 dark:text-white">
                        {isNepali ? f.nameNe : f.nameEn}
                      </h4>
                      <span className="text-xs font-semibold text-agrogreen-600">
                        {f.area} {f.unit}
                      </span>
                    </div>
                    <button
                      onClick={() => deleteField(f.id)}
                      className="p-1.5 text-zinc-400 hover:text-red-600 transition"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 text-xs space-y-1 text-zinc-600 dark:text-zinc-300">
                    <div><strong>{isNepali ? 'माटोको प्रकार:' : 'Soil:'}</strong> {f.soilTypeNe}</div>
                    <div><strong>{isNepali ? 'सिंचाइ सुविधा:' : 'Irrigation:'}</strong> {f.irrigationNe}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Crops (मेरो बाली) */}
      {activeTab === 'crops' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
              {isNepali ? 'खेतबारीमा लगाइएका वर्तमान बाली' : 'Active Planted Crops'}
            </h3>
            <Button variant="primary" size="sm" onClick={() => setIsCropModalOpen(true)}>
              <Plus className="w-3.5 h-3.5 mr-1" />
              {isNepali ? 'बाली दर्ता गर्नुहोस्' : 'Add Crop'}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {crops.map(c => (
              <Card key={c.id} className="p-4 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-base font-bold text-zinc-900 dark:text-white">
                        {isNepali ? c.cropNameNe : c.cropNameEn}
                      </h4>
                      <Badge variant="green" size="xs" className="mt-1">
                        {isNepali ? c.statusNe : c.statusEn}
                      </Badge>
                    </div>
                    <button
                      onClick={() => deleteCrop(c.id)}
                      className="p-1.5 text-zinc-400 hover:text-red-600 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 text-xs space-y-1 text-zinc-600 dark:text-zinc-300">
                    <div><strong>{isNepali ? 'रोपण मिति:' : 'Planted:'}</strong> {c.plantingDate}</div>
                    <div><strong>{isNepali ? 'अनुमानित कटानी:' : 'Harvest:'}</strong> {c.expectedHarvest}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Expenses (खर्च) */}
      {activeTab === 'expenses' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
              {isNepali ? 'मल, बीउ तथा श्रम खर्च सूची' : 'Farm Expenses Ledger'}
            </h3>
            <Button variant="primary" size="sm" onClick={() => setIsExpenseModalOpen(true)}>
              <Plus className="w-3.5 h-3.5 mr-1" />
              {isNepali ? 'खर्च थप्नुहोस्' : 'Add Expense'}
            </Button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800 text-zinc-500 uppercase text-[11px]">
                <tr>
                  <th className="p-3.5">{isNepali ? 'मिति' : 'Date'}</th>
                  <th className="p-3.5">{isNepali ? 'शीर्षक' : 'Category'}</th>
                  <th className="p-3.5">{isNepali ? 'विवरण' : 'Description'}</th>
                  <th className="p-3.5 text-right">{isNepali ? 'रकम (रु.)' : 'Amount'}</th>
                  <th className="p-3.5 text-center">{isNepali ? 'कार्य' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 font-medium">
                {expenses.map(e => (
                  <tr key={e.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                    <td className="p-3.5 text-zinc-500">{e.date}</td>
                    <td className="p-3.5 font-bold text-zinc-800 dark:text-zinc-200">{isNepali ? e.categoryNe : e.categoryEn}</td>
                    <td className="p-3.5 text-zinc-600 dark:text-zinc-300">{isNepali ? e.descriptionNe : e.descriptionEn}</td>
                    <td className="p-3.5 text-right font-black text-red-600 dark:text-red-400">
                      {formatCurrency(e.amount, isNepali)}
                    </td>
                    <td className="p-3.5 text-center">
                      <button
                        onClick={() => deleteExpense(e.id)}
                        className="text-zinc-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Production & Sales (उत्पादन तथा बिक्री) */}
      {activeTab === 'production' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
              {isNepali ? 'कटानी तथा बिक्री आम्दानी अभिलेख' : 'Crop Harvest & Sales Revenue'}
            </h3>
            <Button variant="primary" size="sm" onClick={() => setIsProdModalOpen(true)}>
              <Plus className="w-3.5 h-3.5 mr-1" />
              {isNepali ? 'बिक्री थप्नुहोस्' : 'Record Sale'}
            </Button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800 text-zinc-500 uppercase text-[11px]">
                <tr>
                  <th className="p-3.5">{isNepali ? 'मिति' : 'Date'}</th>
                  <th className="p-3.5">{isNepali ? 'बाली' : 'Crop'}</th>
                  <th className="p-3.5">{isNepali ? 'परिमाण' : 'Quantity'}</th>
                  <th className="p-3.5 text-right">{isNepali ? 'बिक्री दर' : 'Rate'}</th>
                  <th className="p-3.5 text-right">{isNepali ? 'कुल आम्दानी' : 'Total Revenue'}</th>
                  <th className="p-3.5 text-center">{isNepali ? 'कार्य' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 font-medium">
                {production.map(p => (
                  <tr key={p.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                    <td className="p-3.5 text-zinc-500">{p.date}</td>
                    <td className="p-3.5 font-bold text-zinc-800 dark:text-zinc-200">{isNepali ? p.cropNe : p.cropEn}</td>
                    <td className="p-3.5 text-zinc-600 dark:text-zinc-300">{p.quantity} {p.unit}</td>
                    <td className="p-3.5 text-right text-zinc-600 dark:text-zinc-400">रु. {p.sellingPrice}</td>
                    <td className="p-3.5 text-right font-black text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(p.totalIncome, isNepali)}
                    </td>
                    <td className="p-3.5 text-center">
                      <button
                        onClick={() => deleteProduction(p.id)}
                        className="text-zinc-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Field Modal */}
      <Modal isOpen={isFieldModalOpen} onClose={() => setIsFieldModalOpen(false)} title={isNepali ? 'नयाँ खेत थप्नुहोस्' : 'Add New Field'}>
        <form onSubmit={handleSaveField} className="space-y-3.5 text-xs sm:text-sm">
          <div>
            <label className="block font-semibold mb-1">{isNepali ? 'खेत/गराको नाम:' : 'Field Name:'}</label>
            <input
              type="text"
              value={fieldName}
              onChange={(e) => setFieldName(e.target.value)}
              placeholder="उदा. माथिल्लो गरा"
              required
              className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-semibold mb-1">{isNepali ? 'क्षेत्रफल:' : 'Area:'}</label>
              <input
                type="number"
                step="0.1"
                value={fieldArea}
                onChange={(e) => setFieldArea(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">{isNepali ? 'इकाई:' : 'Unit:'}</label>
              <select
                value={fieldUnit}
                onChange={(e) => setFieldUnit(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5"
              >
                <option value="ropani">रोपनी (Ropani)</option>
                <option value="aana">आना (Aana)</option>
                <option value="bigha">बिघा (Bigha)</option>
                <option value="kattha">कट्ठा (Kattha)</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setIsFieldModalOpen(false)}>{isNepali ? 'रद्द' : 'Cancel'}</Button>
            <Button variant="primary" type="submit">{isNepali ? 'सुरक्षित गर्नुहोस्' : 'Save Field'}</Button>
          </div>
        </form>
      </Modal>

      {/* Expense Modal */}
      <Modal isOpen={isExpenseModalOpen} onClose={() => setIsExpenseModalOpen(false)} title={isNepali ? 'खर्च थप्नुहोस्' : 'Record Expense'}>
        <form onSubmit={handleSaveExpense} className="space-y-3.5 text-xs sm:text-sm">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-semibold mb-1">{isNepali ? 'शीर्षक:' : 'Category:'}</label>
              <select
                value={expCat}
                onChange={(e) => setExpCat(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5"
              >
                <option value="बीउ">{isNepali ? 'बीउ' : 'Seeds'}</option>
                <option value="मल तथा पोषण">{isNepali ? 'मल तथा पोषण' : 'Fertilizer'}</option>
                <option value="श्रम / ज्याला">{isNepali ? 'श्रम / ज्याला' : 'Labor'}</option>
                <option value="सिंचाइ">{isNepali ? 'सिंचाइ' : 'Irrigation'}</option>
                <option value="विषादी">{isNepali ? 'विषादी' : 'Pesticides'}</option>
                <option value="ढुवानी">{isNepali ? 'ढुवानी' : 'Transport'}</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">{isNepali ? 'रकम (रु.):' : 'Amount (Rs.):'}</label>
              <input
                type="number"
                value={expAmount}
                onChange={(e) => setExpAmount(e.target.value)}
                required
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 font-bold"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold mb-1">{isNepali ? 'विवरण:' : 'Description:'}</label>
            <input
              type="text"
              value={expDesc}
              onChange={(e) => setExpDesc(e.target.value)}
              placeholder="उदा. खुमल-४ धानको बीउ खरिद"
              className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setIsExpenseModalOpen(false)}>{isNepali ? 'रद्द' : 'Cancel'}</Button>
            <Button variant="primary" type="submit">{isNepali ? 'खर्च सुरक्षित गर्नुहोस्' : 'Save Expense'}</Button>
          </div>
        </form>
      </Modal>

      {/* Production Sale Modal */}
      <Modal isOpen={isProdModalOpen} onClose={() => setIsProdModalOpen(false)} title={isNepali ? 'उत्पादन बिक्री अभिलेख' : 'Record Harvest Sale'}>
        <form onSubmit={handleSaveProduction} className="space-y-3.5 text-xs sm:text-sm">
          <div>
            <label className="block font-semibold mb-1">{isNepali ? 'बालीको नाम:' : 'Crop Name:'}</label>
            <input
              type="text"
              value={prodCrop}
              onChange={(e) => setProdCrop(e.target.value)}
              placeholder="उदा. गोलभेडा / धान"
              required
              className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-semibold mb-1">{isNepali ? 'परिमाण (के.जी.):' : 'Quantity (kg):'}</label>
              <input
                type="number"
                value={prodQty}
                onChange={(e) => setProdQty(e.target.value)}
                required
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">{isNepali ? 'बिक्री दर (रु./के.जी.):' : 'Rate (Rs./kg):'}</label>
              <input
                type="number"
                value={prodPrice}
                onChange={(e) => setProdPrice(e.target.value)}
                required
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setIsProdModalOpen(false)}>{isNepali ? 'रद्द' : 'Cancel'}</Button>
            <Button variant="primary" type="submit">{isNepali ? 'बिक्री सुरक्षित गर्नुहोस्' : 'Save Sale'}</Button>
          </div>
        </form>
      </Modal>

      {/* Crop Modal */}
      <Modal isOpen={isCropModalOpen} onClose={() => setIsCropModalOpen(false)} title={isNepali ? 'बाली दर्ता गर्नुहोस्' : 'Plant New Crop'}>
        <form onSubmit={handleSaveCrop} className="space-y-3.5 text-xs sm:text-sm">
          <div>
            <label className="block font-semibold mb-1">{isNepali ? 'बाली र जात:' : 'Crop & Variety:'}</label>
            <input
              type="text"
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              placeholder="उदा. गोलभेडा (सिर्जना F1)"
              required
              className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-semibold mb-1">{isNepali ? 'रोपण मिति:' : 'Planting Date:'}</label>
              <input
                type="text"
                value={cropPlantDate}
                onChange={(e) => setCropPlantDate(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">{isNepali ? 'अनुमानित कटानी:' : 'Expected Harvest:'}</label>
              <input
                type="text"
                value={cropHarvestDate}
                onChange={(e) => setCropHarvestDate(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setIsCropModalOpen(false)}>{isNepali ? 'रद्द' : 'Cancel'}</Button>
            <Button variant="primary" type="submit">{isNepali ? 'बाली सुरक्षित गर्नुहोस्' : 'Save Crop'}</Button>
          </div>
        </form>
      </Modal>

    </div>
  );
}
