export type LeadStatus = 'new' | 'contacted' | 'closed' | 'lost';

export interface Lead {
    id: number;
    name: string;
    phone: string;
    email?: string;
    course_of_interest: string;
    message?: string;
    status: LeadStatus;
    created_at: string;
    updated_at: string;
}

export interface StoreLeadDTO {
    name: string;
    phone: string;
    email?: string;
    course_of_interest: string;
    message?: string;
}
