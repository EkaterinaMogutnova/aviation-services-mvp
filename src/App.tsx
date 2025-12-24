import React, { useState } from "react";
import { mockServices } from "./mockData";
import ServiceCard from "./components/ServiceCard";
import OrderSummary from "./components/OrderSummary";
import "./App.css";
import type { SelectedService, Service } from "./types";

const App: React.FC = () => {
  const [services] = useState<Service[]>(mockServices);
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>(
    []
  );

  // Вычисление общей суммы при каждом рендере
  const totalPrice = selectedServices.reduce(
    (total, service) => total + service.price * service.quantity,
    0
  );

  // Добавление услуги в заказ
  const handleAddService = (service: Service) => {
    setSelectedServices((prev) => {
      const existingService = prev.find((s) => s.id === service.id);

      if (existingService) {
        return prev.map((s) =>
          s.id === service.id ? { ...s, quantity: s.quantity + 1 } : s
        );
      } else {
        return [...prev, { ...service, quantity: 1 }];
      }
    });
  };

  // Удаление услуги из заказа
  const handleRemoveService = (id: number) => {
    setSelectedServices((prev) => prev.filter((service) => service.id !== id));
  };

  // Обновление количества услуги
  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity === 0) {
      handleRemoveService(id);
      return;
    }

    setSelectedServices((prev) =>
      prev.map((service) =>
        service.id === id ? { ...service, quantity } : service
      )
    );
  };

  // Оформление заказа (заглушка)
  const handleCheckout = () => {
    alert(
      `Заказ оформлен! Общая сумма: ${totalPrice.toLocaleString(
        "ru-RU"
      )} ₽\n\nС вами свяжется представитель авиакомпании для подтверждения деталей.`
    );
    // В реальном приложении здесь был бы запрос к API
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Дополнительные услуги</h1>
        <p className="subtitle">
          Выберите дополнительные услуги для вашего полета
        </p>
      </header>

      <main className="app-main">
        <div className="services-section">
          <h2>Доступные услуги</h2>
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onAdd={handleAddService}
              />
            ))}
          </div>
        </div>

        <div className="order-section">
          <OrderSummary
            selectedServices={selectedServices}
            totalPrice={totalPrice}
            onCheckout={handleCheckout}
            onRemove={handleRemoveService}
            onUpdateQuantity={handleUpdateQuantity}
          />
        </div>
      </main>

      <footer className="app-footer">
        <p>Сервис дополнительных услуг для авиапассажиров</p>
        <p>По вопросам обращайтесь: +7 (XXX) XXX-XX-XX</p>
      </footer>
    </div>
  );
};

export default App;
