import { describe, expect, it, vi } from 'vitest';
import { publishAdoptionStats } from '../../../src/website/src/lambda/publish-adoption-stats';

describe('publishAdoptionStats', () => {
  it('Should_SaveEveryNumber_When_AllSourcesRespond', async () => {
    // Arrange
    const stats = {
      githubStars: 139,
      npmLastMonth: 6620,
      pypiLastMonth: 1533,
      nugetLastMonth: 4802,
    };
    const save = vi.fn(async (_json: string) => {});

    // Act
    await publishAdoptionStats(async () => stats, save);

    // Assert
    expect(JSON.parse(save.mock.calls[0][0])).toEqual(stats);
  });

  it('Should_OmitMissingNumbers_When_SomeSourcesFail', async () => {
    // Arrange
    const load = async () => ({
      githubStars: null,
      npmLastMonth: 6620,
      pypiLastMonth: null,
      nugetLastMonth: 4802,
    });
    const save = vi.fn(async (_json: string) => {});

    // Act
    await publishAdoptionStats(load, save);

    // Assert
    expect(JSON.parse(save.mock.calls[0][0])).toEqual({
      npmLastMonth: 6620,
      nugetLastMonth: 4802,
    });
  });

  it('Should_FailWithoutSaving_When_EverySourceFails', async () => {
    // Arrange
    const load = async () => ({
      githubStars: null,
      npmLastMonth: null,
      pypiLastMonth: null,
      nugetLastMonth: null,
    });
    const save = vi.fn(async (_json: string) => {});

    // Act
    const actual = publishAdoptionStats(load, save);

    // Assert
    await expect(actual).rejects.toThrow('No adoption source responded');
    expect(save).not.toHaveBeenCalled();
  });
});
