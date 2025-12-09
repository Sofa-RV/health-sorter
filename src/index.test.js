import { sortHeroesByHealth } from './index.js';

const heroes = [
  { name: 'мечник', health: 10 },
  { name: 'маг', health: 100 },
  { name: 'лучник', health: 80 }
];

test('сортирует героев по убыванию здоровья', () => {
  const expected = [
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
    { name: 'мечник', health: 10 }
  ];
  expect(sortHeroesByHealth(heroes)).toEqual(expected);
});

test('сохраняет исходный массив неизменным', () => {
  sortHeroesByHealth(heroes);
  expect(heroes[0]).toEqual({ name: 'мечник', health: 10 });
});

test('работает с пустым массивом', () => {
  expect(sortHeroesByHealth([])).toEqual([]);
});
