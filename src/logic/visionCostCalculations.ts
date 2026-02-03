export interface VisionCostInput {
    serviceType: 'examOnly' | 'examGlasses' | 'examContacts' | 'glassesOnly' | 'contactsOnly';
    insurance: 'none' | 'basic' | 'employer';
    frameType: 'budget' | 'midrange' | 'premium';
    lensType: 'single' | 'bifocal' | 'progressive';
    addOns: {
        antiGlare: boolean;
        blueLight: boolean;
        transitions: boolean;
    };
    contactType: 'daily' | 'biweekly' | 'specialty';
    region: 'low' | 'average' | 'high';
}

export interface VisionCostResult {
    examCostLow: number;
    examCostHigh: number;
    frameCostLow: number;
    frameCostHigh: number;
    lensCostLow: number;
    lensCostHigh: number;
    addOnsCostLow: number;
    addOnsCostHigh: number;
    contactsCostLow: number;
    contactsCostHigh: number;
    eyewearCostLow: number;
    eyewearCostHigh: number;
    totalBeforeInsuranceLow: number;
    totalBeforeInsuranceHigh: number;
    insuranceCoveredLow: number;
    insuranceCoveredHigh: number;
    outOfPocketLow: number;
    outOfPocketHigh: number;
    warehouseClubRate: number;
    onlineRetailerRate: number;
}

export const defaultValues: VisionCostInput = {
    serviceType: 'examGlasses',
    insurance: 'employer',
    frameType: 'midrange',
    lensType: 'single',
    addOns: {
        antiGlare: true,
        blueLight: false,
        transitions: false
    },
    contactType: 'biweekly',
    region: 'average'
};

export function calculateVisionCost(input: VisionCostInput): VisionCostResult {
    // Base costs
    const examCosts = { low: 80, high: 200 };

    const frameCosts = {
        budget: { low: 50, high: 100 },
        midrange: { low: 100, high: 200 },
        premium: { low: 200, high: 400 }
    };

    const lensCosts = {
        single: { low: 50, high: 100 },
        bifocal: { low: 100, high: 200 },
        progressive: { low: 150, high: 350 }
    };

    const addOnCosts = {
        antiGlare: { low: 50, high: 150 },
        blueLight: { low: 40, high: 120 },
        transitions: { low: 100, high: 250 }
    };

    const contactCosts = {
        daily: { low: 400, high: 700 },
        biweekly: { low: 150, high: 300 },
        specialty: { low: 300, high: 500 }
    };

    // Insurance allowances
    const insuranceAllowances = {
        none: { examCoverage: 0, frameAllowance: 0, lensAllowance: 0, contactAllowance: 0 },
        basic: { examCoverage: 0.70, frameAllowance: 100, lensAllowance: 100, contactAllowance: 120 },
        employer: { examCoverage: 1.00, frameAllowance: 175, lensAllowance: 150, contactAllowance: 175 }
    };

    // Regional multipliers
    const regionMultipliers = {
        low: 0.85,
        average: 1.0,
        high: 1.25
    };

    const regionMultiplier = regionMultipliers[input.region];

    // Calculate exam cost
    let examCostLow = 0;
    let examCostHigh = 0;
    const includesExam = input.serviceType === 'examOnly' || input.serviceType === 'examGlasses' || input.serviceType === 'examContacts';

    if (includesExam) {
        examCostLow = examCosts.low * regionMultiplier;
        examCostHigh = examCosts.high * regionMultiplier;
    }

    // Calculate glasses costs
    let frameCostLow = 0;
    let frameCostHigh = 0;
    let lensCostLow = 0;
    let lensCostHigh = 0;
    let addOnsCostLow = 0;
    let addOnsCostHigh = 0;

    const includesGlasses = input.serviceType === 'examGlasses' || input.serviceType === 'glassesOnly';

    if (includesGlasses) {
        frameCostLow = frameCosts[input.frameType].low * regionMultiplier;
        frameCostHigh = frameCosts[input.frameType].high * regionMultiplier;

        lensCostLow = lensCosts[input.lensType].low * regionMultiplier;
        lensCostHigh = lensCosts[input.lensType].high * regionMultiplier;

        if (input.addOns.antiGlare) {
            addOnsCostLow += addOnCosts.antiGlare.low;
            addOnsCostHigh += addOnCosts.antiGlare.high;
        }
        if (input.addOns.blueLight) {
            addOnsCostLow += addOnCosts.blueLight.low;
            addOnsCostHigh += addOnCosts.blueLight.high;
        }
        if (input.addOns.transitions) {
            addOnsCostLow += addOnCosts.transitions.low;
            addOnsCostHigh += addOnCosts.transitions.high;
        }

        addOnsCostLow *= regionMultiplier;
        addOnsCostHigh *= regionMultiplier;
    }

    // Calculate contacts costs
    let contactsCostLow = 0;
    let contactsCostHigh = 0;

    const includesContacts = input.serviceType === 'examContacts' || input.serviceType === 'contactsOnly';

    if (includesContacts) {
        contactsCostLow = contactCosts[input.contactType].low * regionMultiplier;
        contactsCostHigh = contactCosts[input.contactType].high * regionMultiplier;
    }

    // Calculate eyewear total (glasses or contacts)
    const eyewearCostLow = frameCostLow + lensCostLow + addOnsCostLow + contactsCostLow;
    const eyewearCostHigh = frameCostHigh + lensCostHigh + addOnsCostHigh + contactsCostHigh;

    // Calculate total before insurance
    const totalBeforeInsuranceLow = examCostLow + eyewearCostLow;
    const totalBeforeInsuranceHigh = examCostHigh + eyewearCostHigh;

    // Calculate insurance coverage
    const allowances = insuranceAllowances[input.insurance];
    let insuranceCoveredLow = 0;
    let insuranceCoveredHigh = 0;

    if (input.insurance !== 'none') {
        // Exam coverage
        if (includesExam) {
            insuranceCoveredLow += examCostLow * allowances.examCoverage;
            insuranceCoveredHigh += examCostHigh * allowances.examCoverage;
        }

        // Eyewear coverage (either glasses allowance or contacts allowance)
        if (includesGlasses) {
            const glassesTotalLow = frameCostLow + lensCostLow + addOnsCostLow;
            const glassesTotalHigh = frameCostHigh + lensCostHigh + addOnsCostHigh;
            const glassesAllowance = allowances.frameAllowance + allowances.lensAllowance;

            insuranceCoveredLow += Math.min(glassesAllowance, glassesTotalLow);
            insuranceCoveredHigh += Math.min(glassesAllowance, glassesTotalHigh);
        }

        if (includesContacts) {
            insuranceCoveredLow += Math.min(allowances.contactAllowance, contactsCostLow);
            insuranceCoveredHigh += Math.min(allowances.contactAllowance, contactsCostHigh);
        }
    }

    // Calculate out of pocket
    const outOfPocketLow = Math.max(0, totalBeforeInsuranceLow - insuranceCoveredHigh);
    const outOfPocketHigh = Math.max(0, totalBeforeInsuranceHigh - insuranceCoveredLow);

    // Comparison rates
    const warehouseClubRate = Math.round((totalBeforeInsuranceLow + totalBeforeInsuranceHigh) / 2 * 0.65);
    const onlineRetailerRate = Math.round((totalBeforeInsuranceLow + totalBeforeInsuranceHigh) / 2 * 0.35);

    return {
        examCostLow: Math.round(examCostLow),
        examCostHigh: Math.round(examCostHigh),
        frameCostLow: Math.round(frameCostLow),
        frameCostHigh: Math.round(frameCostHigh),
        lensCostLow: Math.round(lensCostLow),
        lensCostHigh: Math.round(lensCostHigh),
        addOnsCostLow: Math.round(addOnsCostLow),
        addOnsCostHigh: Math.round(addOnsCostHigh),
        contactsCostLow: Math.round(contactsCostLow),
        contactsCostHigh: Math.round(contactsCostHigh),
        eyewearCostLow: Math.round(eyewearCostLow),
        eyewearCostHigh: Math.round(eyewearCostHigh),
        totalBeforeInsuranceLow: Math.round(totalBeforeInsuranceLow),
        totalBeforeInsuranceHigh: Math.round(totalBeforeInsuranceHigh),
        insuranceCoveredLow: Math.round(insuranceCoveredLow),
        insuranceCoveredHigh: Math.round(insuranceCoveredHigh),
        outOfPocketLow: Math.round(outOfPocketLow),
        outOfPocketHigh: Math.round(outOfPocketHigh),
        warehouseClubRate,
        onlineRetailerRate
    };
}
