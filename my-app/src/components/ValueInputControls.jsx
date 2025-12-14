import style from '../app.module.css';

export const ValueInputControls = ({ onInput, onAdd, isDisabled }) => (
  <div className={style['buttons-container']}>
    <button onClick={onInput} className={`${style.button} ${style['enter-btn']}`}>
      Ввести новое
    </button>
    <button
      onClick={onAdd}
      className={`${style.button} ${style['add-btn']}`}
      disabled={isDisabled}
    >
      Добавить в список
    </button>
  </div>
);
