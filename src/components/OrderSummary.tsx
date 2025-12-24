import React from "react";
import type { SelectedService } from "../types";


interface OrderSummaryProps {
  selectedServices: SelectedService[];
  totalPrice: number;
  onCheckout: () => void;
  onRemove: (id: number) => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  selectedServices,
  totalPrice,
  onCheckout,
  onRemove,
  onUpdateQuantity,
}) => {
  const handleQuantityChange = (id: number, newQuantity: number) => {
    if (newQuantity >= 0) {
      onUpdateQuantity(id, newQuantity);
    }
  };

  if (selectedServices.length === 0) {
    return (
      <div className="order-summary empty">
        <h2>Итого</h2>
        <p className="empty-message">Выберите услуги для добавления в заказ</p>
      </div>
    );
  }

  return (
    <div className="order-summary">
      <h2>Итого</h2>

      <div className="selected-services-list">
        <h3>Выбранные услуги:</h3>
        {selectedServices.map((service) => (
          <div key={service.id} className="selected-service-item">
            <div className="selected-service-info">
              <div className="selected-service-name">{service.name}</div>
              <div className="selected-service-price">
                {service.price.toLocaleString("ru-RU")} ₽ × {service.quantity}
              </div>
            </div>
            <div className="selected-service-actions">
              <div className="quantity-controls">
                <button
                  onClick={() =>
                    handleQuantityChange(service.id, service.quantity - 1)
                  }
                  disabled={service.quantity <= 1}
                  aria-label="Уменьшить количество"
                >
                  −
                </button>
                <span>{service.quantity}</span>
                <button
                  onClick={() =>
                    handleQuantityChange(service.id, service.quantity + 1)
                  }
                  aria-label="Увеличить количество"
                >
                  +
                </button>
              </div>
              <button
                className="remove-button"
                onClick={() => onRemove(service.id)}
                aria-label={`Удалить ${service.name}`}
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="order-total">
        <div className="total-label">Общая сумма:</div>
        <div className="total-price">
          {totalPrice.toLocaleString("ru-RU")} ₽
        </div>
      </div>

      <button className="checkout-button" onClick={onCheckout}>
        Оформить заказ
      </button>

      <p className="checkout-note">
        После нажатия кнопки «Оформить заказ» с вами свяжется представитель
        авиакомпании для подтверждения деталей и оплаты.
      </p>
    </div>
  );
};

export default OrderSummary;
