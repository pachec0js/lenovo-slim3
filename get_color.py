import cv2
import numpy as np

# Extrai o primeiro frame do vídeo
cap = cv2.VideoCapture('public/videoNote.mp4')
ret, frame = cap.read()
if ret:
    # Mostra a cor do pixel (10,10) e do pixel (50,50) - formato BGR
    print("Pixel(10,10):", frame[10, 10])
    print("Pixel(50,50):", frame[50, 50])
    print("Pixel(100,100):", frame[100, 100])
    print("Pixel(0,0):", frame[0, 0])
    # Calcula a media dos 100x100 pixels do canto superior esquerdo
    corner = frame[0:100, 0:100]
    avg = np.mean(corner, axis=(0,1))
    print("Média do canto:", avg)
    
    # Converter para hex (avg no OpenCV é BGR)
    avg_rgb = [int(avg[2]), int(avg[1]), int(avg[0])]
    print("RGB médio:", avg_rgb)
    hex_color = "#{:02x}{:02x}{:02x}".format(avg_rgb[0], avg_rgb[1], avg_rgb[2])
    print("Hex do canto:", hex_color)
    
cap.release()
