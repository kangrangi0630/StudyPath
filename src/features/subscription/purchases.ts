/**
 * 구독 결제 (RevenueCat). 키가 없으면(개발 중) 결제 UI는 '준비 중'으로 보인다.
 * 구매 결과는 RevenueCat 웹훅 → revenuecat-webhook 함수 → subscriptions 테이블로 들어가고,
 * 한도는 서버가 그 테이블로 판단한다. 앱의 상태는 표시용일 뿐이다.
 */
import { Platform } from 'react-native';
import Purchases, { type PurchasesPackage } from 'react-native-purchases';

const apiKey =
  Platform.OS === 'ios'
    ? (process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY ?? '')
    : Platform.OS === 'android'
      ? (process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY ?? '')
      : '';

export const purchasesEnabled = apiKey.length > 0;
export const ENTITLEMENT_ID = 'premium';

let configuredFor: string | null = null;

/** 로그인한 사용자 id로 RevenueCat 고객을 맞춘다 (웹훅의 app_user_id가 된다) */
export async function configurePurchases(userId: string | null) {
  if (!purchasesEnabled) return;
  if (!configuredFor && userId) {
    Purchases.configure({ apiKey, appUserID: userId });
    configuredFor = userId;
    return;
  }
  if (!configuredFor) return;
  if (userId && userId !== configuredFor) {
    await Purchases.logIn(userId);
    configuredFor = userId;
  } else if (!userId) {
    await Purchases.logOut().catch(() => undefined);
  }
}

export type PlanPackage = {
  id: string;
  kind: 'monthly' | 'three_month' | 'annual' | 'other';
  price: string;
  pkg: PurchasesPackage;
};

export async function loadPackages(): Promise<PlanPackage[]> {
  if (!purchasesEnabled) return [];
  const offerings = await Purchases.getOfferings();
  const packages = offerings.current?.availablePackages ?? [];
  const kindOf = (type: string): PlanPackage['kind'] =>
    type === 'MONTHLY'
      ? 'monthly'
      : type === 'THREE_MONTH'
        ? 'three_month'
        : type === 'ANNUAL'
          ? 'annual'
          : 'other';
  const order = { monthly: 0, three_month: 1, annual: 2, other: 3 };
  return packages
    .map((pkg) => ({
      id: pkg.identifier,
      kind: kindOf(pkg.packageType),
      price: pkg.product.priceString,
      pkg,
    }))
    .sort((a, b) => order[a.kind] - order[b.kind]);
}

/** true: 프리미엄 활성. 사용자가 취소하면 false */
export async function purchase(pkg: PurchasesPackage): Promise<boolean> {
  try {
    const { customerInfo } = await Purchases.purchasePackage(pkg);
    return Boolean(customerInfo.entitlements.active[ENTITLEMENT_ID]);
  } catch (e) {
    if ((e as { userCancelled?: boolean }).userCancelled) return false;
    throw e;
  }
}

export async function restorePurchases(): Promise<boolean> {
  if (!purchasesEnabled) return false;
  const info = await Purchases.restorePurchases();
  return Boolean(info.entitlements.active[ENTITLEMENT_ID]);
}

export async function manageSubscriptions() {
  if (!purchasesEnabled) return;
  await Purchases.showManageSubscriptions();
}
