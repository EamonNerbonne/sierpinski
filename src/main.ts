
const canvas = document.createElement("canvas");
document.body.appendChild(canvas);
canvas.width = window.innerWidth - 1;
canvas.height = window.innerHeight - 1;
const ctx = canvas.getContext("2d")!;
const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
const data = imageData.data;
const floatBuffer = new Float32Array(data.length / 4);
let maxVal = 0;
for (let i = 0; i < floatBuffer.length; i++)
    data[i * 4 + 3] = 255;

const points = [
    { x: canvas.width / 2, y: 0 },
    { x: 0, y: canvas.height - 1 },
    { x: canvas.width - 1, y: canvas.height - 1 },
];
let currentPoint = { ...points[0] };


function draw() {
    // Randomize a few pixels in floatBuffer
    const batchSize = document.getElementById("batch-size") as HTMLInputElement;
    let batch = parseInt(batchSize.value);
    batch = batch * batch;

    for (let i = 0; i < batch; i++) {
        const targetPoint = points[Math.floor(Math.random() * points.length)];

        currentPoint.x = ((currentPoint.x + targetPoint.x) / 2);
        currentPoint.y = ((currentPoint.y + targetPoint.y) / 2);
        //console.log(currentPoint);
        const idx = (Math.floor(currentPoint.y) * canvas.width + Math.floor(currentPoint.x));
        const floatVal = floatBuffer[idx] + 1;
        floatBuffer[idx] = floatVal;
        const rescale = floatVal > maxVal;
        if (rescale) {
            maxVal = floatVal;
            for (let i = 0; i < floatBuffer.length; i++) {
                const pixVal = 255.5 * (floatBuffer[i] / maxVal);
                data[i * 4] = pixVal;
                data[i * 4 + 1] = pixVal;
                data[i * 4 + 2] = pixVal;
            }
        } else {
            const pixVal = 255.5 * (floatVal / maxVal);
            data[idx * 4] = pixVal;
            data[idx * 4 + 1] = pixVal;
            data[idx * 4 + 2] = pixVal;
        }
    }

    ctx.putImageData(imageData, 0, 0);
    const delay = document.getElementById("extra-delay") as HTMLInputElement;
    let delayValue = parseInt(delay.value);
    delayValue = delayValue*delayValue;
    document.getElementById("extra-delay-value")!.innerText = delayValue.toString();
    document.getElementById("batch-size-value")!.innerText = batch.toString();

    setTimeout(() => { requestAnimationFrame(draw); }, delayValue);
}

draw();
