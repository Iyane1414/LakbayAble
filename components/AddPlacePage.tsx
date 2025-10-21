
import React, { useState, useCallback } from 'react';
import { View, AIAnalysisResult } from '../types';
import { analyzeAccessibilityFeatures } from '../services/geminiService';
import { UploadIcon, CheckCircleIcon, XCircleIcon } from './Icons';

interface AddPlacePageProps {
  setView: (view: View) => void;
}

const AddPlacePage: React.FC<AddPlacePageProps> = ({ setView }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [aiResult, setAiResult] = useState<AIAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setAiResult(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        const resultStr = reader.result as string;
        setImagePreview(resultStr);
        // Extract base64 part
        const base64Data = resultStr.split(',')[1];
        setBase64Image(base64Data);
        handleAnalyzeImage(base64Data);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeImage = useCallback(async (imageData: string) => {
    if (!imageData) return;
    setIsLoading(true);
    setError(null);
    setAiResult(null);
    try {
      const result = await analyzeAccessibilityFeatures(imageData);
      setAiResult(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Add a Place</h1>

        {/* Step 1 */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3 border-l-4 border-brand-blue pl-3">Step 1: Basic Info</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Place Name" className="p-3 border rounded-md w-full" />
            <input type="text" placeholder="Address" className="p-3 border rounded-md w-full" />
            <select className="p-3 border rounded-md w-full md:col-span-2">
              <option>Select Category</option>
              <option>Restaurant</option>
              <option>Mall</option>
              <option>Hospital</option>
            </select>
          </div>
        </div>

        {/* Step 2 */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3 border-l-4 border-brand-blue pl-3">Step 2: Upload Photos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-brand-blue">
                  <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <span className="mt-2 block text-sm font-medium text-gray-600">
                    Click to upload or drag and drop
                  </span>
                  <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
                </div>
              </label>
              <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/png, image/jpeg" onChange={handleFileChange} />
            </div>

            <div className="min-h-[200px] flex flex-col items-center justify-center bg-gray-100 rounded-lg p-4">
              {imagePreview && <img src={imagePreview} alt="Preview" className="max-h-48 rounded-md mb-4" />}
              {isLoading && <p className="text-brand-blue">⏳ Analyzing image with AI...</p>}
              {error && <p className="text-brand-red">Error: {error}</p>}
              {aiResult && (
                <div className="w-full text-left space-y-2 animate-fade-in">
                  <h3 className="font-bold text-lg">AI Analysis Results:</h3>
                   <AnalysisItem label="Ramp Detected" result={aiResult.ramp} />
                   <AnalysisItem label="Stairs Detected" result={aiResult.stairs} />
                   <div className="flex items-center justify-between p-2 rounded-md bg-gray-200">
                        <span className="font-semibold text-gray-700">Door Width</span>
                        {aiResult.doorWidthCm.value ? (
                             <span className="font-bold text-gray-800">{aiResult.doorWidthCm.value} cm ({(aiResult.doorWidthCm.confidence * 100).toFixed(0)}% conf.)</span>
                        ) : (
                             <span className="font-bold text-gray-500">Not estimable</span>
                        )}
                   </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Step 3 */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3 border-l-4 border-brand-blue pl-3">Step 3: Accessibility Form</h2>
           <div className="space-y-4">
               <p className="text-sm text-gray-600">Please confirm or correct the AI's findings.</p>
               <div className="flex items-center justify-between">
                   <span>Ramp available?</span>
                   <div className="flex gap-2"><button className="px-4 py-1 border rounded-full">Yes</button><button className="px-4 py-1 border rounded-full">No</button></div>
               </div>
                <div className="flex items-center justify-between">
                   <span>Elevator present?</span>
                   <div className="flex gap-2"><button className="px-4 py-1 border rounded-full">Yes</button><button className="px-4 py-1 border rounded-full">No</button></div>
               </div>
               <textarea placeholder="Additional comments..." rows={3} className="p-3 border rounded-md w-full"></textarea>
           </div>
        </div>

        <button 
            onClick={() => { alert('Thank you for your contribution! It has been submitted for verification.'); setView(View.Home); }}
            className="w-full bg-brand-green text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition text-lg">
          Submit for Verification
        </button>
      </div>
    </div>
  );
};

const AnalysisItem: React.FC<{label: string; result: { present: boolean; confidence: number } }> = ({label, result}) => {
    const isPresent = result.present;
    return (
        <div className={`flex items-center justify-between p-2 rounded-md ${isPresent ? 'bg-green-100' : 'bg-red-100'}`}>
            <div className="flex items-center gap-2">
                 {isPresent ? <CheckCircleIcon className="h-5 w-5 text-green-600" /> : <XCircleIcon className="h-5 w-5 text-red-600" />}
                 <span className={`font-semibold ${isPresent ? 'text-green-800' : 'text-red-800'}`}>{label}</span>
            </div>
            <span className={`font-bold text-sm ${isPresent ? 'text-green-700' : 'text-red-700'}`}>
                {(result.confidence * 100).toFixed(0)}% conf.
            </span>
        </div>
    )
}

export default AddPlacePage;
