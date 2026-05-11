useEffect(() => {

  let intervalId: any;

  if (isModelsLoaded && faceapiRef.current) {

    intervalId = setInterval(async () => {

      if (
        videoRef.current &&
        videoRef.current.readyState === 4
      ) {

        const detection =
          await faceapiRef.current
            .detectSingleFace(videoRef.current)
            .withFaceLandmarks()
            .withFaceDescriptor();

        if (!detection) {

          setFaceDetected(false);
          setLivenessPassed(false);

          return;
        }

        setFaceDetected(true);

        const landmarks = detection.landmarks;

        detectBlink(
          landmarks,
          blinkFramesRef,
          setBlinkDetected
        );

        detectHeadMovement(
          landmarks,
          motionHistoryRef,
          setHeadMovementDetected
        );

        const replaySafe =
          detectReplayAttack(
            videoRef.current,
            frameHashesRef
          );

        let score = 0;

        if (blinkDetected) score += 40;

        if (headMovementDetected) score += 40;

        if (replaySafe) score += 20;

        if (score >= 80) {

          setLivenessPassed(true);

          setChallengeText(
            'Liveness Verified'
          );

        } else {

          setLivenessPassed(false);

          if (!blinkDetected) {

            setChallengeText(
              'Please blink your eyes'
            );

          } else if (!headMovementDetected) {

            setChallengeText(
              'Turn your head slowly'
            );
          }
        }
      }

    }, 300);
  }

  return () => clearInterval(intervalId);

}, [
  isModelsLoaded,
  blinkDetected,
  headMovementDetected
]);