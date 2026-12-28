import { EnvironmentProviders, InjectionToken, makeEnvironmentProviders } from '@angular/core';

/** Heading level announced by assistive technology, from `h1` to `h6`. */
export type HubBoardHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** Application-wide defaults for `ng-hub-ui-board`. */
export interface HubBoardConfig {
	/** Level of the column titles. */
	headingLevel: HubBoardHeadingLevel;
}

/**
 * Configuration used when {@link provideHubBoard} is not called.
 *
 * Level 2 is the only one that never skips a level, whatever heading the page has before the board.
 */
export const defaultHubBoardConfig: HubBoardConfig = { headingLevel: 2 };

/** Resolved {@link HubBoardConfig}. The root factory keeps it injectable without any provider. */
export const HUB_BOARD_CONFIG = new InjectionToken<HubBoardConfig>('HUB_BOARD_CONFIG', {
	providedIn: 'root',
	factory: () => defaultHubBoardConfig
});

/**
 * Registers application-wide board defaults.
 *
 * @param config - Values overriding {@link defaultHubBoardConfig}; omitted keys keep their default.
 * @returns Environment providers for `bootstrapApplication` or a route.
 */
export function provideHubBoard(config: Partial<HubBoardConfig> = {}): EnvironmentProviders {
	return makeEnvironmentProviders([{ provide: HUB_BOARD_CONFIG, useValue: { ...defaultHubBoardConfig, ...config } }]);
}
