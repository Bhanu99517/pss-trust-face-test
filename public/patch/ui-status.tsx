<div className="mt-4 text-center">

  <p className="font-semibold text-lg">
    {challengeText}
  </p>

  <div className="mt-2">

    <p>
      Blink:
      {blinkDetected ? ' ✅' : ' ❌'}
    </p>

    <p>
      Head Movement:
      {headMovementDetected ? ' ✅' : ' ❌'}
    </p>

    <p>
      Liveness:
      {livenessPassed
        ? ' ✅ VERIFIED'
        : ' ❌'}
    </p>

  </div>

</div>