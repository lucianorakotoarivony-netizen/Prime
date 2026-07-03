import { inject, computed, OnInit, Signal, Injectable, DestroyRef, WritableSignal } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { magicString } from "./app/constants/magicString";


@Injectable()
export abstract class BaseDetail<T extends {id:T["id"]}> implements OnInit{
    public route: ActivatedRoute = inject(ActivatedRoute);
    public router: Router = inject(Router);
    private destroyRef: DestroyRef = inject(DestroyRef);
    abstract detailData : WritableSignal<T | null>;
    abstract listData : WritableSignal<T[]>;
    abstract backRoute : string;
    abstract loadDetail(id:string):void;
    abstract loadList():void;
    
    ngOnInit(): void {
        this.loadList();
        this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
            const id: string | null = params.get(magicString.id);
            if (id) this.loadDetail(id);
        });
    };

    currentIndex: Signal<number> = computed((): number => {
        const list: T[] = this.listData();
        const currentId: T['id'] | undefined = this.detailData()?.id;
        return list.findIndex(item => item.id === currentId);
    });

    prev: Signal<T | null> = computed(():T | null => {
        const list: T[] = this.listData();
        const index: number = this.currentIndex();
        if (list.length === 0 || list.length === -1) return null;
        const prevIndex: number = (index - 1 + list.length) % list.length;
        return list[prevIndex];
    });

    next: Signal<T | null> = computed((): T | null => {
        const list: T[] = this.listData();
        const index: number = this.currentIndex();
        if (list.length === 0 || list.length === -1) return null;
        const nextIndex: number = (index + 1) % list.length;
        return list[nextIndex];
    });

    goBack(): void{
        this.router.navigate([this.backRoute]);
    };

    retryLoad(): void{
        this.loadList();
        const id: string | null = this.route.snapshot.paramMap.get(magicString.id);
        if (id) this.loadDetail(id);
    };
}