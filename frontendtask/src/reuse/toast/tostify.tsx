import { toast } from 'react-toastify';

export const notifyError = (err:string) => toast.error(err);
export const notifySuccess = (suc:string) => toast.success(suc);