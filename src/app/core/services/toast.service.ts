import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'info';

export type Toast = {
    id: string;
    type: ToastType;
    message: string;
};

@Injectable({ providedIn: 'root' })
export class ToastService {
    private _toasts = signal<Toast[]>([]);
    toasts = this._toasts.asReadonly();

    show(type: ToastType, message: string) {
        const toast: Toast = { id: crypto.randomUUID(), type, message };
        this._toasts.update(list => [...list, toast]);

        setTimeout(() => this.remove(toast.id), 3500);
    }

    success(msg: string) {
        this.show('success', msg);
    }

    error(msg: string) {
        this.show('error', msg);
    }

    info(msg: string) {
        this.show('info', msg);
    }

    remove(id: string) {
        this._toasts.update(list => list.filter(t => t.id !== id));
    }
}