// interfaces/index.ts
export interface NavItem {
id: string;
label: string;
href: string;
hasDropdown?: boolean;
dropdownItems?: NavItem[];
}
export interface Feature {
id: string;
title: string;
description: string;
icon: string;
color?: string;
}
export interface ProcessStep {
id: string;
stepNumber: number;
title: string;
description: string;
icon: string;
}
export interface PricingPlan {
id: string;
name: string;
price: number;
period: string;
description: string;
features: string[];
isPopular?: boolean;
ctaText: string;
}
export interface Testimonial {
id: string;
name: string;
role: string;
company: string;
content: string;
avatar: string;
rating: number;
}

export interface SecurityFeature {
id: string;
title: string;
description: string;
icon: string;
}