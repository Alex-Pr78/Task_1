	import style from '../app.module.css';

	export const List = ({ items }) => {
	return (
		<div className={style['list-container']}>
			<h2 className={style['list-heading']}>Список:</h2>
			{items.length === 0 ? (
			<p className={style['no-text']}>Нет добавленных элементов</p>
			) : (
			<ul className={style.list}>
				{items.map((item) => (
					<li key={item.id}>
					{item.value}{' '}
					<small>({item.date})</small>
					</li>
				))}
			</ul>
			)}
		</div>
	);
	};
