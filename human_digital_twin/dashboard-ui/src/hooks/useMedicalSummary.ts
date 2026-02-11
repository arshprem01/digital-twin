import { useState, useEffect } from 'react';
import { MedicalRecord } from './useMedicalRecords';
import { AISummaryData } from '@/components/AISummaryCard';
import { TimelineEvent } from '@/components/MedicalTimeline';

export function useMedicalSummary() {
    const [summaryData, setSummaryData] = useState<AISummaryData | null>(null);
    const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);

    // Load summary from localStorage on mount
    useEffect(() => {
        const savedSummary = localStorage.getItem('medical_summary_v2');
        const savedTimeline = localStorage.getItem('medical_timeline_v2');

        if (savedSummary) {
            setSummaryData(JSON.parse(savedSummary));
        }
        if (savedTimeline) {
            setTimelineEvents(JSON.parse(savedTimeline));
        }
    }, []);

    const generateSummary = async (newRecord: MedicalRecord, allRecords: MedicalRecord[]) => {
        setIsGenerating(true);

        // Simulate AI processing delay (2s)
        await new Promise(resolve => setTimeout(resolve, 2000));

        let newSummaryData: AISummaryData;
        let newEvent: TimelineEvent;

        // --- AI LOGIC SIMULATION ---
        // This simulates the "LLM" response based on the accumulative data context.

        const recordCount = allRecords.length;
        const latestCategory = newRecord.category;

        // SCENARIO 1: First Upload (Baseline)
        if (recordCount === 1) {
            newSummaryData = {
                overallSummary: "Patient baseline established. Comprehensive review of the uploaded CBC and Metabolic Panel indicates generally stable organ function, identifying mild anemia (Hb 13.2 g/dL) as the primary finding. White blood cell count and electrolytes are within normal limits.",
                keyConditions: ["Mild Anemia", "Vitamin D Deficiency (Suspected)"],
                medications: ["None reported"],
                trends: ["Baseline established"],
                nextSteps: "Recommended dietary monitoring for iron intake. Repeat CBC in 8 weeks to track Hemoglobin trends.",
                findings: [
                    { category: 'Hematology', param: 'Hemoglobin (Hb)', value: '13.2', unit: 'g/dL', status: 'low' },
                    { category: 'Hematology', param: 'Hematocrit', value: '38.5', unit: '%', status: 'normal' },
                    { category: 'Hematology', param: 'WBC Count', value: '6.8', unit: 'K/uL', status: 'normal' },
                    { category: 'Hematology', param: 'RBC Count', value: '4.50', unit: 'M/uL', status: 'normal' },
                    { category: 'Hematology', param: 'Platelets', value: '245', unit: 'K/uL', status: 'normal' },
                    { category: 'Metabolic', param: 'Glucose', value: '92', unit: 'mg/dL', status: 'normal' },
                    { category: 'Metabolic', param: 'Creatinine', value: '0.9', unit: 'mg/dL', status: 'normal' },
                    { category: 'Metabolic', param: 'Sodium', value: '140', unit: 'mmol/L', status: 'normal' },
                    { category: 'Metabolic', param: 'Potassium', value: '4.2', unit: 'mmol/L', status: 'normal' },
                    { category: 'Thyroid', param: 'TSH', value: '3.8', unit: 'mIU/L', status: 'normal' },
                ]
            };

            newEvent = {
                id: newRecord.id,
                date: newRecord.date,
                type: newRecord.category,
                title: 'Initial Complete Blood Count',
                summary: 'Baseline established. Mild anemia detected (Hb 13.2). All other major organs clear.',
                status: 'new'
            };
        }
        // SCENARIO 2: Cumulative Update (The "Anemia -> Hypothyroidism" progression)
        else {
            newSummaryData = {
                overallSummary: "Longitudinal analysis of the new report reveals a significant shift in Thyroid function. TSH has spiked to 8.5 mIU/L (High), confirming onset of Hypothyroidism. Conversely, Hematology markers show improvement, with Hemoglobin stabilizing at 13.8 g/dL.",
                keyConditions: ["Hypothyroidism (New)", "Anemia (Stabilizing)"],
                medications: ["Levothyroxine 50mcg (Suggested)"],
                trends: [
                    "Hemoglobin: Improved (+0.6 g/dL)",
                    "TSH: Spiked (3.8 -> 8.5 mIU/L)",
                    "Energy Levels: Reported Low"
                ],
                nextSteps: "Immediate Endocrinologist referral. Initiate T4 therapy. Monitor cardiac response.",
                findings: [
                    { category: 'Thyroid', param: 'TSH', value: '8.5', unit: 'mIU/L', status: 'high' },
                    { category: 'Thyroid', param: 'Free T4', value: '0.7', unit: 'ng/dL', status: 'low' },
                    { category: 'Hematology', param: 'Hemoglobin (Hb)', value: '13.8', unit: 'g/dL', status: 'normal' },
                    { category: 'Hematology', param: 'WBC Count', value: '7.1', unit: 'K/uL', status: 'normal' },
                    { category: 'Metabolic', param: 'Glucose', value: '98', unit: 'mg/dL', status: 'normal' },
                    { category: 'Metabolic', param: 'Cholesterol (Total)', value: '210', unit: 'mg/dL', status: 'high' },
                    { category: 'Metabolic', param: 'LDL', value: '135', unit: 'mg/dL', status: 'high' }
                ]
            };

            newEvent = {
                id: newRecord.id,
                date: newRecord.date,
                type: newRecord.category,
                title: 'Thyroid Dysfunction & Lipids',
                summary: 'New findings: Hypothyroidism confirmed (TSH 8.5). Elevated Cholesterol noted.',
                status: 'worsened'
            };
        }

        // Update State
        setSummaryData(newSummaryData);

        const updatedTimeline = [...timelineEvents, newEvent].sort((a, b) =>
            new Date(b.date).getTime() - new Date(a.date).getTime()
        ); // Sort newest first

        setTimelineEvents(updatedTimeline);

        // Persist
        localStorage.setItem('medical_summary_v2', JSON.stringify(newSummaryData));
        localStorage.setItem('medical_timeline_v2', JSON.stringify(updatedTimeline));

        setIsGenerating(false);
    };

    const clearSummary = () => {
        setSummaryData(null);
        setTimelineEvents([]);
        localStorage.removeItem('medical_summary_v2');
        localStorage.removeItem('medical_timeline_v2');
    };

    return {
        summaryData,
        timelineEvents,
        isGenerating,
        generateSummary,
        clearSummary
    };
}
