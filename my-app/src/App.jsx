
import style from './app.module.css';

import { useState } from 'react';
import { List } from './components/list';
import { ValueInputControls } from './components/ValueInputControls'

export const App = () => {
  const [value, setValue] = useState('');
  const [list, setList] = useState([]);
  const [error, setError] = useState('');

  const onInputButtonClick = () => {
    const promptValue = prompt('Введите значение (минимум 3 символа)');

    if (promptValue === null) return;

    if (promptValue.length < 3) {
      setError('Введенное значение должно содержать минимум 3 символа');
      setValue(promptValue);
    } else {
      setValue(promptValue);
      setError('');
    }
  };

  const isValueValid = value.length >= 3;

  const onAddButtonClick = () => {
    if (!isValueValid) return;

    const newId = Date.now();
    const now = new Date();
    const formattedDate = now.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    setList((prevList) => [
      ...prevList,
      {
        id: newId,
        value: value,
        date: formattedDate,
      },
    ]);

    setValue('');
    setError('');
  };

  return (
    <>
      <div className={style.app}>
			<h1 className={style['page-heading']}>Ввод значения</h1>
			<p className={style['no-margin-text']}>
				Текущее значение <code>value</code>: "
				<output className={style['current-value']}>{value}</output>"
			</p>

			{error && <div className={style.error}>{error}</div>}

		  <ValueInputControls
			onInput={onInputButtonClick}
			onAdd={onAddButtonClick}
			isDisabled={!isValueValid}/>

        <List items={list} />
      </div>
    </>
  );
};
