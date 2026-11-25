# Flujo
```mermaid
sequenceDiagram
    participant Tienda
    participant API
    participant PostgreSQL
    participant Pasarela
    participant Redis as Redis (cola)
    participant Notifier
    participant Proveedor as Proveedor de correo

    Tienda->>API: POST /api/public/orders — publicRoutes (public.ts:74-86), aún sin pedido
    API->>PostgreSQL: createOrder inserta pedido y entradas (service.ts:30, 92-105), pedido pending, entradas pending [migración: 58, 78]
    PostgreSQL-->>API: commit y datos del pedido, pedido pending, entradas pending
    API-->>Tienda: HTTP 201, createOrder (public.ts:80-86, service.ts:108), pedido pending, entradas pending

    Tienda->>API: POST /api/public/orders/:id/pay — publicRoutes (public.ts:90-92), pedido pending, entradas pending
    API->>PostgreSQL: payOrder consulta y comprueba el pedido (service.ts:112-119), pedido pending, entradas pending
    API->>Pasarela: charge del total (service.ts:121, payments-client.ts:10-19), pedido pending, entradas pending

    alt Pago aprobado
        Pasarela-->>API: charge aprobado, pedido pending, entradas pending
        API->>PostgreSQL: guarda el cargo y marca entradas válidas, con QR (payOrder, service.ts:132-140), pedido paid, entradas valid
        PostgreSQL-->>API: commit, pedido paid, entradas valid
        API->>Redis: enqueueEmail order-confirmed (service.ts:145, queue.ts:19-23), pedido paid, entradas valid
        Redis-->>Notifier: worker consume el job (index.ts:9-14), pedido paid, entradas valid
        Notifier->>PostgreSQL: sendOrderConfirmed carga pedido pagado y entradas válidas (jobs.ts:27-40), pedido paid, entradas valid
        PostgreSQL-->>Notifier: pedido y entradas para el correo, pedido paid, entradas valid
        Notifier->>Proveedor: genera QR y envía el correo con las entradas (jobs.ts:47-64, SMTP: smtp.ts:14-16)
        Proveedor-->>Notifier: resultado del envío, pedido paid, entradas valid
        Notifier->>PostgreSQL: registra el envío en email_log (jobs.ts:65), pedido paid, entradas valid
    else Pago rechazado
        Pasarela-->>API: charge declined, pedido pending, entradas pending
        API->>PostgreSQL: marca pedido failed y entradas void (payOrder, service.ts:123-126)
        PostgreSQL-->>API: commit, pedido failed, entradas void
        API-->>Tienda: HTTP 402 con motivo del rechazo (service.ts:128), pedido failed, entradas void
        Note over API,Notifier: No se encola el correo, no se envían entradas.
    end
```