import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 text-white shadow-[0_10px_24px_rgba(234,88,12,0.24)] ring-1 ring-white/15">
                <AppLogoIcon className="size-5 stroke-current text-white" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">
                    TOKO MATERIAL DIMS
                </span>
            </div>
        </>
    );
}
