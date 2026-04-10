import { Injectable, Injector, Type, inject } from '@angular/core';
import { Overlay } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';

@Injectable({ providedIn: 'root' })
export class DrawerService {
    private overlay = inject(Overlay);
    private injector = inject(Injector);

    open<T>(component: Type<T>, data?: any) {
        const overlayRef = this.overlay.create({
            hasBackdrop: true,
            backdropClass: 'bg-black/50',
            positionStrategy: this.overlay
                .position()
                .global()
                .right('0')
                .top('0'),
            height: '100vh',
            panelClass: 'drawer-panel',
        });

        overlayRef.backdropClick().subscribe(() => overlayRef.dispose());

        const portal = new ComponentPortal(component, null, this.createInjector(data));
        overlayRef.attach(portal);

        return {
            close: () => overlayRef.dispose(),
        };
    }

    private createInjector(data: any) {
        return Injector.create({
            providers: [{ provide: 'DRAWER_DATA', useValue: data }],
            parent: this.injector,
        });
    }
}