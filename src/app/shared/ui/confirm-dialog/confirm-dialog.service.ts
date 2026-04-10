import { Injectable, Injector, inject } from '@angular/core';
import { Overlay } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { ConfirmDialog } from './confirm-dialog.component';

@Injectable({ providedIn: 'root' })
export class ConfirmDialogService {
    private overlay = inject(Overlay);
    private injector = inject(Injector);

    confirm(title: string, message: string): Promise<boolean> {
        return new Promise(resolve => {
            const overlayRef = this.overlay.create({
                hasBackdrop: true,
                backdropClass: 'bg-black/50',
                positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
            });

            const close = (result: boolean) => {
                overlayRef.dispose();
                resolve(result);
            };

            overlayRef.backdropClick().subscribe(() => close(false));

            const portal = new ComponentPortal(
                ConfirmDialog,
                null,
                Injector.create({
                    providers: [
                        {
                            provide: 'CONFIRM_DATA',
                            useValue: {
                                title,
                                message,
                                confirm: () => close(true),
                                cancel: () => close(false),
                            },
                        },
                    ],
                    parent: this.injector,
                })
            );

            overlayRef.attach(portal);
        });
    }
}