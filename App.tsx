
import React, { useState } from 'react';
import { calculateBMI, interpretBMI } from './services/BMICalculator';
import type { BMIResult, Gender } from './types';
import InputField from './components/InputField';
import SelectField from './components/SelectField';
import ResultCard from './components/ResultCard';
import BMITable from './components/BMITable';

const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-2 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
  </svg>
);


function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<Gender>('');
  const [bmiResult, setBmiResult] = useState<BMIResult | null>(null);
  const [error, setError] = useState<string>('');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);
    const ageNum = parseInt(age, 10);

    if (isNaN(weightNum) || isNaN(heightNum) || isNaN(ageNum) || weightNum <= 0 || heightNum <= 0 || ageNum <= 0 || !gender) {
      setError('Por favor, preencha todos os campos com valores válidos.');
      setBmiResult(null);
      return;
    }
    
    setError('');
    const bmiValue = calculateBMI(weightNum, heightNum);
    const interpretation = interpretBMI(bmiValue);
    setBmiResult({
      value: bmiValue,
      ...interpretation
    });
  };

  const handleReset = () => {
    setWeight('');
    setHeight('');
    setAge('');
    setGender('');
    setBmiResult(null);
    setError('');
  };


  return (
    <div className="bg-brand-light-gray min-h-screen font-sans p-4 sm:p-6 lg:p-8">
      <main className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex justify-center items-center">
            <HeartIcon />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">Calculadora de IMC</h1>
          </div>
          <p className="text-gray-600 mt-2 text-lg">
            Avalie seu Índice de Massa Corporal de forma rápida e precisa.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <form onSubmit={handleCalculate} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField
                  label="Peso"
                  id="weight"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="Ex: 70"
                  unit="kg"
                  type="number"
                />
                <InputField
                  label="Altura"
                  id="height"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="Ex: 175"
                  unit="cm"
                  type="number"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField
                  label="Idade"
                  id="age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Ex: 30"
                  unit="anos"
                  type="number"
                />
                <SelectField
                  label="Sexo"
                  id="gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value as Gender)}
                  options={[
                    { value: '', label: 'Selecione...' },
                    { value: 'male', label: 'Masculino' },
                    { value: 'female',label: 'Feminino' },
                  ]}
                />
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                <button 
                  type="submit" 
                  className="w-full bg-brand-blue text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:ring-offset-2"
                >
                  Calcular IMC
                </button>
                <button 
                  type="button"
                  onClick={handleReset}
                  className="w-full bg-gray-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                >
                  Limpar
                </button>
              </div>
            </form>
            
            {bmiResult && (
              <div className="mt-8">
                <ResultCard result={bmiResult} />
              </div>
            )}
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <BMITable />
          </div>
        </div>

        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>
            <strong>Aviso:</strong> Esta calculadora de IMC é uma ferramenta de referência e não substitui a consulta com um profissional de saúde.
            Os resultados para crianças, atletas, idosos e gestantes podem necessitar de interpretação especializada.
          </p>
          <p className="mt-2">© {new Date().getFullYear()} IMC Calculator. Todos os direitos reservados.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
