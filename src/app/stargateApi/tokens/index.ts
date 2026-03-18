import { InjectionToken } from "@angular/core";
import { HttpInterceptor, HttpContextToken } from "@angular/common/http";

/**
 * Injection token for the StargateApi client base API path
 */
export const BASE_PATH_STARGATEAPI = new InjectionToken<string>('BASE_PATH_STARGATEAPI', {
    providedIn: 'root',
    factory: () => '', // Default fallback
});
/**
 * Injection token for the StargateApi client HTTP interceptor instances
 */
export const HTTP_INTERCEPTORS_STARGATEAPI = new InjectionToken<HttpInterceptor[]>('HTTP_INTERCEPTORS_STARGATEAPI', {
    providedIn: 'root',
    factory: () => [], // Default empty array
});
/**
 * HttpContext token to identify requests belonging to the StargateApi client
 */
export const CLIENT_CONTEXT_TOKEN_STARGATEAPI = new HttpContextToken<string>(() => 'StargateApi');
