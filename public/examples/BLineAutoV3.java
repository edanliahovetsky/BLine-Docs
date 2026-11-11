package frc.robot;

import bline.commands.FollowPath;
import bline.following.DriveType;
import bline.path.Path;
import org.wpilib.command3.Command;
import org.wpilib.command3.Mechanism;
import org.wpilib.command3.Scheduler;
import org.wpilib.math.controller.PIDController;
import org.wpilib.math.geometry.Pose2d;
import org.wpilib.math.kinematics.ChassisVelocities;

/** Connect to your existing drivetrain and TimedRobot lifecycle. */
public final class BLineAutoV3 {
    /** The same requirement must be used by your other drive commands. */
    public interface Drive extends Mechanism {
        Pose2d getPose();
        void resetPose(Pose2d pose);
        ChassisVelocities getMeasuredRobotRelativeVelocity();
        void driveRobotRelative(ChassisVelocities velocity);
    }

    private final Drive drive;
    private final Scheduler scheduler = Scheduler.getDefault();
    private final Command auto;

    public BLineAutoV3(DriveType driveType, Drive drive) {
        this.drive = drive;
        // Illustrative low-speed starting gains, not tuned gains for your robot.
        var paths = new FollowPath.Builder(
            driveType, drive,
            drive::getPose, drive::resetPose,
            drive::getMeasuredRobotRelativeVelocity, drive::driveRobotRelative,
            new PIDController(1.3, 0, 0),
            new PIDController(2.0, 0, 0),
            new PIDController(0.5, 0, 0)
        ).withShouldFlip(() -> false);
        FollowPath.registerEventTrigger("arrived", () -> System.out.println("First path reached its endpoint"));
        auto = paths.build(new Path("first-path")).withPoseReset();
    }

    /** Call once from TimedRobot.robotPeriodic(). */
    public void robotPeriodic() { scheduler.run(); }

    /** Call from TimedRobot.autonomousInit(). */
    public void autonomousInit() { scheduler.schedule(auto); }

    /** Call from teleopInit() and disabledInit(); this example owns all commands. */
    public void endAutonomous() {
        scheduler.cancelAll();
        FollowPath.clearPendingEventTriggers();
        drive.driveRobotRelative(new ChassisVelocities());
    }
}
