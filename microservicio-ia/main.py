from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd
import uvicorn

# Cargar el modelo entrenado
modelo = joblib.load('modelo_hotel.pkl')

app = FastAPI(title="API de Predicción Hotel Acuario")

class DatosEntrada(BaseModel):
    mes: int
    temporada_cod: int
    precio_noche: float
    noches: int

@app.post("/predecir")
def predecir(datos: DatosEntrada):
    df_nuevo = pd.DataFrame([{
        'mes': datos.mes,
        'temporada_cod': datos.temporada_cod,
        'precio_noche': datos.precio_noche,
        'noches': datos.noches
    }])
    prediccion = modelo.predict(df_nuevo)[0]
    return {
        "demanda_alta": bool(prediccion),
        "mensaje": "Demanda ALTA" if prediccion == 1 else "Demanda BAJA"
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)
