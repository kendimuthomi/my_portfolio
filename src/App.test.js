import siteData from './siteData';

test('site data contains basic portfolio content', () => {
  expect(siteData.name).toBeTruthy();
  expect(siteData.title).toBeTruthy();
  expect(siteData.projects.length).toBeGreaterThan(0);
});
