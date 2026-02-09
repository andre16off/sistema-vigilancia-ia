from ultralytics import YOLO
import cv2
import requests
import datetime
import time

# --- CONFIGURACIÓN ---
model = YOLO("yolov8n.pt") 
URL_SERVIDOR = "http://localhost:3000/alerta"
INTERVALO_ESPERA = 10  # Segundos a esperar entre alertas

# --- ESTADO ---
cap = cv2.VideoCapture(0)
ultima_alerta = 0

print("--- SISTEMA VIGILANTE INICIADO ---")
print(f"Enviando datos a: {URL_SERVIDOR}")

while cap.isOpened():
    ret, frame = cap.read()
    if not ret: break

    # Detección
    results = model(frame, stream=True, verbose=False) # verbose=False limpia la terminal

    for r in results:
        for box in r.boxes:
            # Datos de la detección
            cls_id = int(box.cls[0])
            label = model.names[cls_id]
            conf = float(box.conf[0])

            # LÓGICA: Solo Personas y Confianza > 60%
            if label == "person" and conf > 0.60:
                tiempo_actual = time.time()
                
                # ¿Ya pasó el tiempo de espera?
                if tiempo_actual - ultima_alerta > INTERVALO_ESPERA:
                    hora_str = datetime.datetime.now().strftime("%H:%M:%S")
                    
                    payload = {
                        "evento": "INTRUSO_DETECTADO",
                        "timestamp": hora_str,
                        "confianza": round(conf, 2),
                        "ubicacion": "Camara_Principal_Piura"
                    }

                    try:
                        print(f"📡 Enviando alerta: {hora_str}...")
                        requests.post(URL_SERVIDOR, json=payload, timeout=0.5)
                        ultima_alerta = tiempo_actual
                    except Exception as e:
                        print(f"❌ Error conectando al servidor: {e}")

        # Dibujar cajas (Opcional, consume un poco de recursos)
        frame = r.plot()

    cv2.imshow("Camara de Seguridad IA", frame)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()

cv2.destroyAllWindows()