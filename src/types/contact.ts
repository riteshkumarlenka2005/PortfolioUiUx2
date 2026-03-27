export interface ContactFormData {
    name: string;
    email: string;
    subject?: string;
    message: string;
}

export interface ContactSubmission extends ContactFormData {
    id: string;
    createdAt: Date;
    read: boolean;
    responded: boolean;
}
