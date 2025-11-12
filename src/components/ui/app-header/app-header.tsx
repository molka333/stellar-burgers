import React, { FC } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './app-header.module.css';
import { TAppHeaderUIProps } from './type';
import {
  BurgerIcon,
  ListIcon,
  Logo,
  ProfileIcon
} from '@zlden/react-developer-burger-ui-components';

export const AppHeaderUI: FC<TAppHeaderUIProps> = ({ userName }) => {
  const location = useLocation();

  const getIconType = (path: string) =>
    location.pathname === path ? 'primary' : 'secondary';

  const getTextClass = (path: string) =>
    location.pathname === path ? 'text_color_primary' : 'text_color_inactive';
  
  return (
    <header className={styles.header}>
      <nav className={`${styles.menu} p-4`}>
        <div className={styles.menu_part_left}>
          <>
            <Link to='/' className={`${styles.link} p-5`}>
              <BurgerIcon type={getIconType('/')} />
              <p
                className={`text text_type_main-default ml-2 mr-10 ${getTextClass('/')}`}
              >
                Конструктор
              </p>
            </Link>
          </>
          <>
            <Link to='/feed' className={`${styles.link} p-5`}>
              <ListIcon type={getIconType('/feed')} />
              <p
                className={`text text_type_main-default ml-2 ${getTextClass('/feed')}`}
              >
                Лента заказов
              </p>
            </Link>
          </>
        </div>
        <div className={styles.logo}>
          <Link to='/' className={`${styles.link} p-5`}>
            <Logo className='' />
          </Link>
        </div>
        <div className={styles.link_position_last}>
          <Link to='/profile' className={`${styles.link} p-5`}>
            <ProfileIcon type={getIconType('/profile')} />
            <p
              className={`text text_type_main-default ml-2 ${getTextClass('/profile')}`}
            >
              {userName || 'Личный кабинет'}
            </p>
          </Link>
        </div>
      </nav>
    </header>
  );
};
