import React, { useState } from 'react';
import { IssueType } from '../../types';
import { getAICategory } from '../../services/geminiService';

type CitizenView = 'home' | 'report' | 'track' | 'participate';

interface ReportingFormProps {
  setView: (view: CitizenView) => void;
}


const ReportingForm: React.FC<ReportingFormProps> = ({ setView }) => {
    const [step, setStep] = useState(1);
    const [issueType, setIssueType] = useState<IssueType | ''>('');
    const [description, setDescription] = useState('');
    const [photo, setPhoto] = useState<File | null>(null);
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuggestingCategory, setIsSuggestingCategory] = useState(false);
    const [aiSuggested, setAiSuggested] = useState(false);


    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setPhoto(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            alert("Issue submitted successfully!");
            setIsSubmitting(false);
            setView('track');
        }, 1500);
    };

    const handleDescriptionBlur = async () => {
        if (description.length > 10) {
            setIsSuggestingCategory(true);
            setAiSuggested(false);
            const suggestedCategory = await getAICategory(description);
            if (suggestedCategory) {
                setIssueType(suggestedCategory);
                setAiSuggested(true);
            }
            setIsSuggestingCategory(false);
        }
    };

    const ProgressTracker = () => (
        <div className="w-full mb-8">
            <div className="flex justify-between items-center text-sm font-medium text-gray-500">
                <div className={`flex flex-col items-center ${step >= 1 ? 'text-vibrant-teal' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 1 ? 'bg-vibrant-teal text-white border-vibrant-teal' : 'border-gray-300'}`}>1</div>
                    <p className="mt-2">Details</p>
                </div>
                <div className={`flex-1 h-1 mx-4 ${step >= 2 ? 'bg-vibrant-teal' : 'bg-gray-200'}`}></div>
                <div className={`flex flex-col items-center ${step >= 2 ? 'text-vibrant-teal' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 2 ? 'bg-vibrant-teal text-white border-vibrant-teal' : 'border-gray-300'}`}>2</div>
                    <p className="mt-2">Location</p>
                </div>
                <div className={`flex-1 h-1 mx-4 ${step >= 3 ? 'bg-vibrant-teal' : 'bg-gray-200'}`}></div>
                <div className={`flex flex-col items-center ${step >= 3 ? 'text-vibrant-teal' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 3 ? 'bg-vibrant-teal text-white border-vibrant-teal' : 'border-gray-300'}`}>3</div>
                    <p className="mt-2">Confirm</p>
                </div>
            </div>
        </div>
    );

    return (
        <div className="bg-white py-12">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-gray-900 font-display">Report a New Issue</h2>
                    <p className="mt-4 text-lg text-gray-500">Your report helps us improve our city. Thank you.</p>
                </div>

                <div className="bg-gray-50 p-8 rounded-lg shadow-md">
                    <ProgressTracker />

                    <form onSubmit={handleSubmit}>
                        {step === 1 && (
                            <div className="space-y-6 animate-fade-in">
                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                                    <textarea
                                        id="description"
                                        rows={4}
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        onBlur={handleDescriptionBlur}
                                        className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md focus:ring-vibrant-teal focus:border-vibrant-teal"
                                        placeholder="Please provide as much detail as possible. We'll suggest a category for you."
                                        required
                                    />
                                </div>
                                <div>
                                    <div className="flex items-center justify-between">
                                        <label htmlFor="issueType" className="block text-sm font-medium text-gray-700">Type of Issue</label>
                                        {isSuggestingCategory && <span className="text-xs text-gray-500">AI suggesting...</span>}
                                        {aiSuggested && <span className="text-xs text-vibrant-teal font-medium">AI Suggested</span>}
                                    </div>
                                    <select
                                        id="issueType"
                                        value={issueType}
                                        onChange={(e) => setIssueType(e.target.value as IssueType)}
                                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-vibrant-teal focus:border-vibrant-teal sm:text-sm rounded-md"
                                        required
                                    >
                                        <option value="" disabled>Select an issue type</option>
                                        {Object.values(IssueType).map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Upload a Photo (Optional)</label>
                                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                                        <div className="space-y-1 text-center">
                                            {photoPreview ? (
                                                <img src={photoPreview} alt="Preview" className="mx-auto h-24 w-auto object-cover rounded-md" />
                                            ) : (
                                                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            )}
                                            <div className="flex text-sm text-gray-600">
                                                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-vibrant-teal hover:text-teal-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-vibrant-teal">
                                                    <span>Upload a file</span>
                                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handlePhotoChange} accept="image/*" />
                                                </label>
                                                <p className="pl-1">or drag and drop</p>
                                            </div>
                                            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <button type="button" onClick={() => setStep(2)} className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-vibrant-teal hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-vibrant-teal">
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-6 animate-fade-in">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Pin Location on Map</label>
                                    <p className="text-xs text-gray-500">Click on the map to drop a pin at the issue location.</p>
                                    <div className="mt-2 h-64 bg-gray-200 rounded-md flex items-center justify-center relative overflow-hidden">
                                        <img src="https://picsum.photos/800/400?grayscale" alt="map placeholder" className="w-full h-full object-cover"/>
                                        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-accent-orange drop-shadow-lg animate-bounce" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 20l-4.95-6.05a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="flex justify-between">
                                    <button type="button" onClick={() => setStep(1)} className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">Back</button>
                                    <button type="button" onClick={() => setStep(3)} className="py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-vibrant-teal hover:bg-teal-600">Next</button>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-6 animate-fade-in">
                                <h3 className="text-lg font-medium leading-6 text-gray-900">Confirm Your Submission</h3>
                                <div className="bg-white p-4 rounded-md border">
                                    <p><strong>Type:</strong> {issueType}</p>
                                    <p><strong>Description:</strong> {description}</p>
                                    <p><strong>Location:</strong> Pin dropped (coordinates placeholder)</p>
                                    {photoPreview && <img src={photoPreview} alt="Your upload" className="mt-2 h-32 w-auto rounded-md" />}
                                </div>
                                <div className="flex justify-between">
                                    <button type="button" onClick={() => setStep(2)} className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">Back</button>
                                    <button type="submit" disabled={isSubmitting} className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-accent-orange hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-orange disabled:bg-orange-300">
                                        {isSubmitting ? 'Submitting...' : 'Submit Issue'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ReportingForm;
