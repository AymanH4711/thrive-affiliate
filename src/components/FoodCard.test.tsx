import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { FoodCard, type Food } from './FoodCard';

const food: Food = {
  id: 1,
  name: 'Lentils',
  subtext: 'Cooked',
  category: 'Legumes',
  gi: '21-32',
  gl: 4,
  badge: 'High fibre',
  benefit: 'Slow-digesting carbohydrate',
  mechanism: 'Soluble fibre',
  serving: '1/2 cup',
  tips: 'Rinse canned lentils',
};

describe('FoodCard', () => {
  it('shows the food name, badge and GI/GL values', () => {
    const html = renderToStaticMarkup(<FoodCard food={food} />);
    for (const text of ['Lentils', 'High fibre', '21-32', '>4<']) {
      expect(html).toContain(text);
    }
  });

  it('only shows the impact meter when asked', () => {
    expect(renderToStaticMarkup(<FoodCard food={food} />)).not.toContain('Impact');
    expect(renderToStaticMarkup(<FoodCard food={food} showGLMeter />)).toContain('Impact');
  });
});
