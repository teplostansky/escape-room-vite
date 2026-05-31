import { useEffect, useRef } from 'react';
import { Icon, Marker } from 'leaflet';
import { useMap } from '../../shared/hooks/use-map';
import { ContactsInfo, ContactsMapPinIcon } from '../../shared/constants';

const pinIcon = new Icon({
  iconUrl: ContactsMapPinIcon.Url,
  iconSize: ContactsMapPinIcon.Size,
  iconAnchor: ContactsMapPinIcon.Anchor,
});

const ContactsPage = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const map = useMap(mapContainerRef, {
    center: ContactsInfo.Map.Coords,
    zoom: ContactsInfo.Map.Zoom,
  });

  useEffect(() => {
    if (map === null) {
      return;
    }

    const marker = new Marker(ContactsInfo.Map.Coords, { icon: pinIcon }).addTo(
      map,
    );

    return () => {
      marker.remove();
    };
  }, [map]);

  return (
    <main className="page-content decorated-page">
      <div className="decorated-page__decor" aria-hidden="true">
        <picture>
          <source
            type="image/webp"
            srcSet="/img/content/maniac/maniac-bg-size-m.webp, /img/content/maniac/maniac-bg-size-m@2x.webp 2x"
          />
          <img
            src="/img/content/maniac/maniac-bg-size-m.jpg"
            srcSet="/img/content/maniac/maniac-bg-size-m@2x.jpg 2x"
            width={1366}
            height={1959}
            alt=""
          />
        </picture>
      </div>
      <div className="container">
        <div className="page-content__title-wrapper page-content__title-wrapper--underlined">
          <p className="subtitle page-content__subtitle">
            квесты в Санкт-Петербурге
          </p>
          <h1 className="title title--size-m page-content__title">Контакты</h1>
        </div>
        <div className="contacts">
          <dl className="contacts__list">
            <div className="contacts__item">
              <dt className="contacts__dt">Адрес</dt>
              <dd className="contacts__dd">
                <address className="contacts__address">
                  {ContactsInfo.Address.City}
                  <br /> {ContactsInfo.Address.Street}
                </address>
              </dd>
            </div>
            <div className="contacts__item">
              <dt className="contacts__dt">Режим работы</dt>
              <dd className="contacts__dd">{ContactsInfo.WorkingHours}</dd>
            </div>
            <div className="contacts__item">
              <dt className="contacts__dt">Телефон</dt>
              <dd className="contacts__dd">
                <a className="link" href={ContactsInfo.Phone.Href}>
                  {ContactsInfo.Phone.Display}
                </a>
              </dd>
            </div>
            <div className="contacts__item">
              <dt className="contacts__dt">E&ndash;mail</dt>
              <dd className="contacts__dd">
                <a className="link" href={ContactsInfo.Email.Href}>
                  {ContactsInfo.Email.Display}
                </a>
              </dd>
            </div>
          </dl>
          <div className="contacts__map">
            <div className="map">
              <div className="map__container" ref={mapContainerRef} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export { ContactsPage };
